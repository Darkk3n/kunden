using System.Text.Json.Serialization;
using Kunden.Api.Shared;
using Kunden.Persistence;
using Microsoft.EntityFrameworkCore;

// Domain DateTimes have Unspecified kind; map them to "timestamp without time zone".
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(opt =>
{
   opt.AddDefaultPolicy(policy =>
   {
      policy.WithOrigins("http://localhost:3000").AllowAnyMethod().AllowAnyHeader();
   });
});
// Add services to the container.

builder.Services.AddControllers()
   .AddJsonOptions(x =>
            {
               x.JsonSerializerOptions.Converters.Add(new DateOnlyConverter("yyyy/MM/dd"));
               x.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
            });
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHealthChecks();
builder.Services.AddApplicationServices();
builder.Services.AddPersistenceServices(builder.Configuration);

var app = builder.Build();

using var scope = app.Services.CreateScope();
var services = scope.ServiceProvider;

try
{
   var context = services.GetRequiredService<KundenDataContext>();
   await context.Database.MigrateAsync();
}
catch (Exception ex)
{
   var logger = services.GetRequiredService<ILogger<Program>>();
   logger.LogError(ex, "An error ocurred during migration");
}
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
   app.UseSwagger();
   app.UseSwaggerUI();
}

app.UseCors();
// app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();
app.MapHealthChecks("/health");

await app.RunAsync();
