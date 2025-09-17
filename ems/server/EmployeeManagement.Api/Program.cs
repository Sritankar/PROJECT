using System.Text;
using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// Configuration
var configuration = builder.Configuration;

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<EmsDbContext>(options =>
{
    var connectionString = configuration.GetConnectionString("DefaultConnection")
        ?? configuration["MYSQL_CONNECTION_STRING"]
        ?? "server=localhost;port=3306;database=ems;user=root;password=Password123!";
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
});

builder.Services.AddScoped<TokenService>();
builder.Services.AddScoped<PasswordService>();

var jwtKey = configuration["JWT:Key"] ?? configuration["JWT__Key"] ?? "super_secret_demo_key_change_me";
var jwtIssuer = configuration["JWT:Issuer"] ?? configuration["JWT__Issuer"] ?? "ems.local";
var jwtAudience = configuration["JWT:Audience"] ?? configuration["JWT__Audience"] ?? "ems.clients";

var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtIssuer,
        ValidAudience = jwtAudience,
        IssuerSigningKey = signingKey,
        ClockSkew = TimeSpan.FromMinutes(2)
    };
});

builder.Services.AddAuthorization();

builder.Services.AddCors(policy =>
{
    policy.AddDefaultPolicy(p =>
        p.AllowAnyHeader().AllowAnyMethod().AllowCredentials().SetIsOriginAllowed(_ => true));
});

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Auto-create and seed DB
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<EmsDbContext>();
    await db.Database.EnsureCreatedAsync();
    await DbInitializer.InitializeAsync(db, scope.ServiceProvider.GetRequiredService<PasswordService>());
}

app.Run();

