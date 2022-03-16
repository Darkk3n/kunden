using System.Security.Cryptography;
using System.Text;
using Kunden.Domain.Users;
using Kunden.Persistence;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Core.Authentication
{
   public class Register
   {
      public class RegisterCommand : IRequest<Result<Unit>>
      {
         public UserDto User { get; set; }
      }

      public class RegisterCommandHandler : IRequestHandler<RegisterCommand, Result<Unit>>
      {
         private readonly KundenDataContext context;

         public RegisterCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<Result<Unit>> Handle(RegisterCommand request, CancellationToken cancellationToken)
         {
            var user = context.Users.FirstOrDefaultAsync(e => e.Email == request.User.Email);
            if (user == null)
            {
               CreatePasswordHash(request.User.Password, out byte[] passwordHash, out byte[] passwordSalt);
               var newUser = new User();
               newUser.Email = request.User.Email;
               newUser.FirstName = request.User.FirstName;
               newUser.LastName = request.User.LastName;
               newUser.BornDate = request.User.BornDate;
               newUser.Sex = request.User.Sex;
               newUser.PasswordHash = passwordHash;
               newUser.PasswordSalt = passwordSalt;

               context.Users.Add(newUser);
               var res = await context.SaveChangesAsync() > 0;
               if (!res)
               {
                  return Result<Unit>.Failure("Failed to register user");
               }
               return Result<Unit>.Success(Unit.Value);
            }

            return Result<Unit>.Failure("Email already exists");
         }

         private void CreatePasswordHash(string password, out byte[] passwordHash, out byte[] passwordSalt)
         {
            using (var hmac = new HMACSHA512())
            {
               passwordSalt = hmac.Key;
               passwordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
            }
         }
      }
   }
}
