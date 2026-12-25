using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using CleanArchitecture.Application.Services;
using CleanArchitecture.Domain.Interface;
using CleanArchitecture.Infrastructure.Data;
using CleanArchitecture.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using System;

var builder = WebApplication.CreateBuilder(args);

// MySQL workbench connection DATABASE 
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
// Add services to the container.
builder.Services.AddDbContext<BlogDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))
);

builder.Services.AddScoped<IBlogRepository, BlogRepository>();
builder.Services.AddScoped<IBlogService, BlogService>();

//For mssql
//builder.Services.AddDbContext<BlogDbContext>(options =>
//options.UseSqlite(builder.Configuration.GetConnectionString("BlogDbContext") ??
//throw new InvalidOperationException("Connection string 'BlogDbContext' not found.")));
//builder.Services.AddTransient<IBlogRepository,BlogRepository>();
//builder.Services.AddTransient<IBlogService,BlogService>();

// Add services
builder.Services.AddControllers();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
// ================= SWAGGER =================
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo { Title = "CleanArchitecture API", Version = "v1" });

    // Fix schema ID conflicts
    options.CustomSchemaIds(type => type.FullName);

    // JWT Bearer token support
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter 'Bearer {token}'"
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
            },
            Array.Empty<string>()
        }
    });
});

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// ================= JWT CONFIG =================
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new Exception("JWT Key missing in appsettings.json");

var jwtIssuer = builder.Configuration["Jwt:Issuer"];
var jwtAudience = builder.Configuration["Jwt:Audience"];

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"], // Add to appsettings.json
            ValidAudience = builder.Configuration["Jwt:Audience"], // Add to appsettings.json
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"])) // Add to appsettings.json
        };
    });

builder.Services.AddSingleton<JwtTokenGenerator>();



var app = builder.Build();

// Configure the HTTP request pipeline. ====== MIDDLEWARE ======
//if (app.Environment.IsDevelopment())
//{
//    app.UseDeveloperExceptionPage();
//}


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

//? Comment this for now
//app.UseHttpsRedirection();

app.UseCors("AllowAll");
app.UseAuthentication(); // ✅ Must come before UseAuthorization
app.UseAuthorization();

app.MapControllers();

app.Run();
