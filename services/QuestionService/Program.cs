using Common;
using Microsoft.EntityFrameworkCore;
using QuestionService.Data;
using QuestionService.Services;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);
builder.AddServiceDefaults();
builder.Services.AddMemoryCache();
builder.Services.AddControllers();
builder.Services.AddScoped<TagService>();
builder.Services.AddKeyCloakAuthentication();
builder.AddNpgsqlDbContext<QuestionDbContext>("questionDb");

await builder.UseWolverineWithRabbitMqAsync(static opts =>
{
    opts.PublishAllMessages().ToRabbitExchange("questions");
    opts.ApplicationAssembly = typeof(Program).Assembly;
});

var app = builder.Build();

app.MapDefaultEndpoints();
app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var service = scope.ServiceProvider;
    try
    {
        var context = service.GetRequiredService<QuestionDbContext>();
        await context.Database.MigrateAsync();
    }
    catch (Exception exception)
    {
        var logger = service.GetRequiredService<ILogger<Program>>();
        logger.LogError(exception, "Cannot Migratte Db");
    }
}

app.Run();
