using Kunden.Persistence;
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
builder.Services.AddDbContext<KundenDataContext>(opt =>
{
   opt.UseSqlite(builder.Configuration.GetConnectionString("KundenConnection"));
});

var app = builder.Build();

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

app.Run();
