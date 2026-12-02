using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Kunden.Domain.Authentication;
using Kunden.Domain.Users;
using Kunden.Persistence.Repository;
using MediatR;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace Kunden.Core.Authentication
{
   public class Login
   {
      public class LoginCommand : IRequest<Result<string>>
      {
         public UserAuthDto User { get; set; }
      }

      public class LoginCommandHandler : IRequestHandler<LoginCommand, Result<string>>
      {
         private readonly IConfiguration configuration;
         readonly IAsyncRespository<User> asyncRespository;

         public LoginCommandHandler(IConfiguration configuration, IAsyncRespository<User> asyncRespository)
         {
            this.configuration = configuration;
            this.asyncRespository = asyncRespository;
         }

         public async Task<Result<string>> Handle(LoginCommand request, CancellationToken cancellationToken)
         {
            var user = await asyncRespository.FindAsync(e => e.Email == request.User.Email);
            if (user == null)
            {
               return Result<string>.Failure("Usuario no encontrado.");
            }

            if (!VerifyPasswordHash(request.User.Password, user.PasswordHash, user.PasswordSalt))
            {
               return Result<string>.Failure("Contraseña incorrecta.");
            }

            return Result<string>.Success(CreateToken(user));
         }

         private bool VerifyPasswordHash(string password, byte[] passwordHash, byte[] passwordSalt)
         {
            using (var hmac = new HMACSHA512(passwordSalt))
            {
               var computedHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
               return computedHash.SequenceEqual(passwordHash);
            }
         }

         private string CreateToken(User user)
         {
            var claims = new List<Claim>()
            {
               new Claim(ClaimTypes.Name, user.Email),
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(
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
}
