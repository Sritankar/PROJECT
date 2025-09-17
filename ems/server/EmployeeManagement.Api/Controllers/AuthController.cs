using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.Models;
using EmployeeManagement.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace EmployeeManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly EmsDbContext _dbContext;
        private readonly IConfiguration _configuration;
        private readonly PasswordService _passwordService;

        public AuthController(EmsDbContext dbContext, IConfiguration configuration, PasswordService passwordService)
        {
            _dbContext = dbContext;
            _configuration = configuration;
            _passwordService = passwordService;
        }

        public record LoginRequest(string Username, string Password);
        public record LoginResponse(string Token, string Username, string Role);

        [HttpPost("login")]
        public async Task<ActionResult<LoginResponse>> Login(LoginRequest request)
        {
            var user = await _dbContext.Users.FirstOrDefaultAsync(u => u.Username == request.Username);
            if (user == null) return Unauthorized();
            if (!_passwordService.VerifyPassword(request.Password, user.PasswordHash, user.PasswordSalt)) return Unauthorized();

            var token = GenerateJwtToken(user);
            return Ok(new LoginResponse(token, user.Username, user.Role));
        }

        private string GenerateJwtToken(User user)
        {
            var issuer = _configuration["JWT:Issuer"] ?? "ems.local";
            var audience = _configuration["JWT:Audience"] ?? "ems.clients";
            var key = _configuration["JWT:Key"] ?? "super_secret_demo_key_change_me";
            var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));
            var credentials = new SigningCredentials(signingKey, SecurityAlgorithms.HmacSha256);

            var claims = new List<Claim>
            {
                new(JwtRegisteredClaimNames.Sub, user.Username),
                new(ClaimTypes.Role, user.Role)
            };

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.UtcNow.AddHours(8),
                signingCredentials: credentials);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}

