using FluentValidation;
using Kunden.Api.Shared;
using Kunden.Api.Shared.PipelineBehaviors;
using Kunden.Core.Core;
using Kunden.Core.Users;
using Kunden.Persistence;
using MediatR;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddCors(opt =>
{
   opt.AddDefaultPolicy(policy =>
   {
      policy.WithOrigins("http://localhost:3000").AllowAnyMethod().AllowAnyHeader();
   });
});
// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddAutoMapper(typeof(MappingProfiles).Assembly);
builder.Services.AddMediatR(typeof(Create.Handler).Assembly);
builder.Services.AddValidatorsFromAssembly(typeof(Create.Handler).Assembly);
builder.Services.AddTransient(typeof(IPipelineBehavior<,>), typeof(ValidationBehaviour<,>));
builder.Services.AddTransient(typeof(IPipelineBehavior<,>), typeof(LoggingBehaviour<,>));

builder.Services.AddDbContext<KundenDataContext>(opt =>
{
   opt.UseSqlite(builder.Configuration.GetConnectionString("KundenConnection"));
});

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

await app.RunAsync();
