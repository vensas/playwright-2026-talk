var builder = DistributedApplication.CreateBuilder(args);

var postgres = builder.AddPostgres("postgres")
    .WithImage("postgres", "16")
    .WithPgAdmin();

var database = postgres.AddDatabase("deployordie");

// The backend keeps port 5000. The frontend calls http://localhost:5000 from the
// browser, and the slides and the tests use the same port.
// Aspire 17: AddDotnetProject replaces the obsolete AddProject<T>. It uses the "http"
// launch profile of the backend, which gives the "http" endpoint. This code sets that
// endpoint to port 5000 and removes the proxy.
var backend = builder.AddDotnetProject("backend", "../deploy-or-die-backend/DeployOrDie.Api/DeployOrDie.Api.csproj")
    .WithEndpoint("http", endpoint =>
    {
        endpoint.Port = 5000;
        endpoint.TargetPort = 5000;
        endpoint.IsProxied = false;
    })
    .WithEnvironment("ConnectionStrings__DefaultConnection", database)
    .WaitFor(database);

// Rspack has no own Aspire resource type. AddJavaScriptApp runs the "dev" script,
// which starts rspack serve.
builder.AddJavaScriptApp("frontend", "../deploy-or-die-frontend")
    .WithPnpm()
    .WithHttpEndpoint(port: 3000, env: "PORT", isProxied: false)
    .WithExternalHttpEndpoints()
    .WaitFor(backend);

builder.Build().Run();
