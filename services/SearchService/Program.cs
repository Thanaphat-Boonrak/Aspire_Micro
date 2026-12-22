using System.Text.RegularExpressions;
using Common;
using JasperFx;
using JasperFx.CodeGeneration;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;
using SearchService.Data;
using SearchService.Models;
using Typesense;
using Typesense.Setup;
using Wolverine;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);
builder.AddServiceDefaults();

var typeSenseUri = builder.Configuration["TYPESENSE_TYPESENSE"];
var typeSenseApiKey = builder.Configuration["typesense:apikey"];
if (string.IsNullOrWhiteSpace(typeSenseUri) || string.IsNullOrWhiteSpace(typeSenseApiKey))
{
    throw new InvalidOperationException(
        $"Missing Typesense config. uri='{typeSenseUri}', hasKey={!string.IsNullOrWhiteSpace(typeSenseApiKey)}"
    );
}
var uri = new Uri(typeSenseUri);
builder.Services.AddTypesenseClient(config =>
{
    config.ApiKey = typeSenseApiKey;
    config.Nodes = new List<Node> { new(uri.Host, uri.Port.ToString(), uri.Scheme) };
});

await builder.UseWolverineWithRabbitMqAsync(static opts =>
{
    opts.CodeGeneration.TypeLoadMode = TypeLoadMode.Dynamic;
    opts.CodeGeneration.AlwaysUseServiceLocationFor<Typesense.ITypesenseClient>();
    opts.ApplicationAssembly = typeof(Program).Assembly;

    opts.ListenToRabbitQueue(
        "search-svc.questions",
        queue =>
        {
            queue.IsDurable = true;
            queue.BindExchange("questions");
        }
    );
});

var app = builder.Build();
app.MapDefaultEndpoints();

app.MapGet(
    "/search",
    async (string? query, ITypesenseClient client) =>
    {
        var rawQuery = query ?? string.Empty;
        string? tag = null;

        var searchText = rawQuery;

        var tagMatch = Regex.Match(rawQuery, @"\[(.*?)]");
        if (tagMatch.Success)
        {
            tag = tagMatch.Groups[1].Value;
            searchText = rawQuery.Replace(tagMatch.Value, "").Trim();
        }

        searchText = Regex.Replace(searchText, @"\s+", " ").Trim();
        var queryForTypeSense = string.IsNullOrWhiteSpace(searchText) ? "*" : searchText;

        var searchParams = new SearchParameters(queryForTypeSense, "title,content");
        if (!string.IsNullOrWhiteSpace(tag))
        {
            var tags = tag.Split(
                    ',',
                    StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries
                )
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Select(t => $"\"{t.Replace(@"\", @"\\").Replace("\"", "\\\"")}\"")
                .ToList();
            if (tags.Count > 0)
            {
                searchParams.FilterBy = $"tags:=[{string.Join(",", tags)}]";
            }
        }
        try
        {
            var result = await client.Search<SearchQuestion>("questions", searchParams);
            return Results.Ok(result.Hits.Select(hit => hit.Document));
        }
        catch (Exception e)
        {
            return Results.Problem("Typesense search failed", e.Message);
        }
    }
);

app.MapGet(
    "/search/similar-titles",
    async (string query, ITypesenseClient client) =>
    {
        var searchParams = new SearchParameters(query, "title");
        try
        {
            var result = await client.Search<SearchQuestion>("questions", searchParams);
            return Results.Ok(result.Hits.Select(hit => hit.Document));
        }
        catch (Exception e)
        {
            return Results.BadRequest($"Error search-similar {e}");
        }
    }
);

using (var scope = app.Services.CreateScope())
{
    var client = scope.ServiceProvider.GetRequiredService<ITypesenseClient>();
    await SearchInitializer.EnsureIndexExists(client);
}

app.Run();
