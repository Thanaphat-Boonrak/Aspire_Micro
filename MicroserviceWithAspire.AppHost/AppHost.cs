using Microsoft.Extensions.Hosting;

var builder = DistributedApplication.CreateBuilder(args);

var compose = builder
    .AddDockerComposeEnvironment("production")
    .WithDashboard(dashboard => dashboard.WithHostPort(8080));

var keycloak = builder
    .AddKeycloak("keycloak", port: 6001)
    .WithDataVolume("keycloak-data")
    .WithEnvironment("KC_HTTP_ENABLED", "true")
    .WithoutHttpsCertificate()
    .WithEnvironment("KC_HOSTNAME_STRICT", "false")
    .WithEnvironment("VIRTUAL_HOST", "id.thanaphat2005.local")
    .WithEnvironment("VIRTUAL_PORT", "8080")
    .WithExternalHttpEndpoints()
    .WithRealmImport("../Infrastructure/realms");
var postgres = builder
    .AddPostgres("postgres", port: 5432)
    .WithDataVolume("postgres-data")
    .WithPgAdmin();

var typeSenseApiKey = builder.AddParameter("typesense-api-key", secret: true);
var typeSense = builder
    .AddContainer("typesense", "typesense/typesense", "29.0")
    .WithEnvironment("TYPESENSE_DATA_DIR", "/data")
    .WithEnvironment("TYPESENSE_ENABLE_CORS", "true")
    .WithEnvironment("TYPESENSE_API_KEY", typeSenseApiKey)
    .WithVolume("typesense-data", "/data")
    .WithEndpoint(8108, 8108, name: "typesense", scheme: "http");

var typeSenseContainer = typeSense.GetEndpoint("typesense");
var questionDb = postgres.AddDatabase("questionDb");

var rabbitMq = builder
    .AddRabbitMQ("messaging")
    .WithDataVolume("rabbitmq-data")
    .WithManagementPlugin(port: 15672);

var questionService = builder
    .AddDotnetProject("question-svc", "../services/QuestionService/QuestionService.csproj")
    .WithReference(keycloak)
    .WaitFor(keycloak)
    .WaitFor(rabbitMq)
    .WithReference(rabbitMq)
    .WithReference(questionDb)
    .WaitFor(questionDb);

var searchService = builder
    .AddDotnetProject("search-svc", "../services/SearchService/SearchService.csproj")
    .WithReference(typeSenseContainer)
    .WaitFor(rabbitMq)
    .WithReference(rabbitMq)
    .WaitFor(typeSense)
    .WithReference(typeSenseContainer)
    .WithEnvironment("typesense__apikey", typeSenseApiKey);

var yarp = builder
    .AddYarp("gateway")
    .WithConfiguration(yarpBuilder =>
    {
        yarpBuilder.AddRoute("/questions/{**catch-all}", questionService);
        yarpBuilder.AddRoute("/tags/{**catch-all}", questionService);
        yarpBuilder.AddRoute("/search/{**catch-all}", searchService);
        yarpBuilder.AddRoute("/test/{**catch-all}", questionService);
    })
    .WithEnvironment("VIRTUAL_HOST", "api.thanaphat2005.local")
    .WithEnvironment("VIRTUAL_PORT", "5000")
    .WithExternalHttpEndpoints()
    .WithHostPort(8001);

var webapp = builder
    .AddJavaScriptApp("webapp", "../web-app/")
    .WithHttpEndpoint(env: "PORT", port: 3000);

if (!builder.Environment.IsDevelopment())
{
    builder
        .AddContainer("nginx-proxy", "nginxproxy/nginx-proxy", "1.8")
        .WithEndpoint(80, 80, "nginx", isExternal: true)
        .WithBindMount("/Users/thanaphatboonrak/.kiri/run/docker.sock", "/tmp/docker.sock", true);
}

builder.Build().Run();
