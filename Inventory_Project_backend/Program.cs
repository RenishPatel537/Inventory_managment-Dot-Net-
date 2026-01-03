using System.Text;
using FluentValidation;
using FluentValidation.AspNetCore;
using Inventory_Project.FluentValidation;
using Inventory_Project.Mappings;
using Inventory_Project.Models;
using Inventory_Project.PublicClasses;
using Inventory_Project.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using QuestPDF.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


//Add Dependencie
builder.Services.AddDbContext<InventoryContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("dbcs")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalhost",
        builder => builder
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

builder.Services.AddAutoMapper(typeof(AutoMapperProfile));

//builder.Services.AddControllers()
//    .AddFluentValidation(fv =>
//    {
//        fv.RegisterValidatorsFromAssemblyContaining<CategoryDtoValidator>();
//    });

builder.Services.AddFluentValidation(); //From Asp Net Core
builder.Services.AddValidatorsFromAssemblyContaining<Program>();

// JWT Authentication config
var jwtSettings = builder.Configuration.GetSection("Jwt");
var key = Encoding.UTF8.GetBytes(jwtSettings["Key"]);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings["Issuer"],
        ValidAudience = jwtSettings["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(key),

        NameClaimType = "Name",   // instead of ClaimTypes.Name
        RoleClaimType = "Role"
    };
});

builder.Services.AddSingleton<TokenService>();
QuestPDF.Settings.License = LicenseType.Community;


var app = builder.Build();

app.UseStaticFiles(); // This serves wwwroot


// Use CORS
app.UseCors("AllowLocalhost");


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
