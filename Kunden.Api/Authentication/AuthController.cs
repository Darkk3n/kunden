using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using Kunden.Api.Shared;
using Kunden.Domain.Authentication;
using Kunden.Domain.Users;
using Kunden.Persistence;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace Kunden.Api.Authentication
{
	[ApiController]
	[Route("api/[controller]")]
	public class AuthController : BaseController
	{
		private readonly IConfiguration configuration;
		private readonly KundenDataContext context;

		public AuthController(IConfiguration configuration, KundenDataContext context)
		{
			this.configuration = configuration;
			this.context = context;
		}

		[HttpPost(nameof(Register))]
		public async Task<ActionResult<string>> Register(UserDto request) 
		{
			var user = context.Users.FirstOrDefault(e => e.Email == request.Email);
			if (user != null)
			{
				return BadRequest("Email already exists.");
			}
			CreatePasswordHash(request.Password, out byte[] passwordHash, out byte[] passwordSalt);
			var newUser = new User();
			newUser.Email= request.Email;
			newUser.FirstName = request.FirstName;
			newUser.LastName = request.LastName;
			newUser.BornDate = request.BornDate;
			newUser.Sex = request.Sex;
			newUser.PasswordHash= passwordHash;
			newUser.PasswordSalt= passwordSalt;

			context.Users.Add(newUser);
			await context.SaveChangesAsync();
			return Ok("Registration Success!");
		}

		[HttpPost(nameof(Login))]
		public async Task<ActionResult<string>> Login(UserAuthDto request)
		{
			var user = context.Users.FirstOrDefault(e => e.Email == request.Email);
			if (user == null)
			{
				return BadRequest("User not found.");
			}

			if (!VerifyPasswordHash(request.Password, user.PasswordHash, user.PasswordSalt))
			{
				return BadRequest("Wrong password.");
			}

			var token = CreateToken(user);
			return Ok(token);
		}

		[HttpPost(nameof(ResetPassword))]
		public async Task ResetPassword(string email, string passWord) 
		{
		
		}

		private void CreatePasswordHash(string password, out byte[] passwordHash, out byte[] passwordSalt) 
		{
			using (var hmac = new HMACSHA512())
			{
				passwordSalt = hmac.Key;
				passwordHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
			}
		}

		private bool VerifyPasswordHash(string password, byte[] passwordHash, byte[] passwordSalt)
		{
			using (var hmac = new HMACSHA512(passwordSalt))
			{
				var computedHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
				return computedHash.SequenceEqual(passwordHash);
			}
		}

		private string CreateToken(User user) 
		{
			var claims = new List<Claim>() 
			{
				new Claim(ClaimTypes.Name, user.Email),
			};

			var key = new SymmetricSecurityKey(System.Text.Encoding.UTF8.GetBytes(
				configuration.GetSection("AppSettings:Token").Value));

			var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);
			var token = new JwtSecurityToken(
				claims: claims,
				expires: DateTime.Now.AddDays(1),
				signingCredentials: credentials);

			var jwt = new JwtSecurityTokenHandler().WriteToken(token);

			return jwt;
		}
	}
}
