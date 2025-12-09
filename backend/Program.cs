using Microsoft.EntityFrameworkCore;
using backend.Models;

var builder = WebApplication.CreateBuilder(args);

// 1. CONECTAR BASE DE DATOS
builder.Services.AddDbContext<EventPlannerDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("EventPlannerDB")));

// 2. CONFIGURAR PERMISOS (CORS) - ¡CRUCIAL!
builder.Services.AddCors(options => {
    options.AddPolicy("PermitirReact",
        policy => policy.WithOrigins("http://localhost:3000") // Tu página web
                        .AllowAnyHeader()
                        .AllowAnyMethod());
});

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// === ZONA DE MIDDLEWARE ===

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// 3. ACTIVAR PERMISOS (Debe ir ANTES de Authorization)
app.UseCors("PermitirReact");

app.UseAuthorization();

app.MapControllers();

app.Run();