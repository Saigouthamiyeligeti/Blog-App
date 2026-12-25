//using Microsoft.AspNetCore.Identity.Data;
//using Microsoft.IdentityModel.Tokens;
//using System.IdentityModel.Tokens.Jwt;
//using System.Security.Claims;
//using System.Text;
using CleanArchitecture.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CleanArchitecture.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly JwtTokenGenerator _jwtGenerator;

        public AuthController(JwtTokenGenerator jwtGenerator)
        {
            _jwtGenerator = jwtGenerator;
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            // Validate credentials (replace with real DB logic)
            if (request.Username != "admin" || request.Password != "password")
                return Unauthorized("Invalid credentials");

            var token = _jwtGenerator.GenerateToken(request.Username);

            return Ok(new
            {
                token,
                expiration = DateTime.UtcNow.AddHours(1) // optional
            });

        }
    }
    // LoginRequest can also be nested here for small projects
    public class LoginRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}