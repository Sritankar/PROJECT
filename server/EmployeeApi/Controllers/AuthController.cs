using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using EmployeeApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
	private readonly IConfiguration _config;
	public AuthController(IConfiguration config)
	{
		_config = config;
	}

	[HttpPost("login")]
	public IActionResult Login([FromBody] UserLogin login)
	{
		if (login.Username == "admin" && login.Password == "admin123")
		{
			var tokenHandler = new JwtSecurityTokenHandler();
			var key = Encoding.UTF8.GetBytes(_config["Jwt:Key"]!);
			var tokenDescriptor = new SecurityTokenDescriptor
			{
				Subject = new ClaimsIdentity(new[]
				{
					new Claim(ClaimTypes.Name, login.Username),
					new Claim(ClaimTypes.Role, "Admin")
				}),
				Expires = DateTime.UtcNow.AddHours(8),
				Issuer = _config["Jwt:Issuer"],
				Audience = _config["Jwt:Audience"],
				SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
			};
			var token = tokenHandler.CreateToken(tokenDescriptor);
			return Ok(new { token = tokenHandler.WriteToken(token) });
		}
		return Unauthorized();
	}
}