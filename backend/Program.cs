var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(c => c.AddDefaultPolicy(p => p.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin()));
var app = builder.Build();

app.UseCors();

app.MapGet("/", () => "Hello World!");
app.MapGet("/somedata", () => new {status = "OK"});

app.MapPost("/profilePicture", (IFormFile file) => {
    Console.WriteLine($"filename: {file.FileName}");
    using (var stream = new FileStream("uploads/" + file.FileName, FileMode.Create)){
        file.CopyTo(stream);
    }
}).DisableAntiforgery();

app.MapGet("/pictures", () => {
    string[] files = Directory.GetFiles("uploads/");
    // map -> select
    // filter -> where
    // always end in .ToArray() or .ToList()
    return files.Select(f => f.Replace("uploads/", "")).ToArray();
});

app.MapGet("/picture/{name}", (string name) => {
    var filePath = File.OpenRead($"uploads/{name}");
    var extension = name.Split(".")[^1]; //grabs last item
    var mimeType = extension switch{
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "jpeg" => "image/jpeg",
        _ => "",
    };
    return Results.File(filePath, mimeType);
});

app.Run();
