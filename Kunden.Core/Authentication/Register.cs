using System.Security.Cryptography;
using System.Text;
using AutoMapper;
using Kunden.Domain.Users;
using Kunden.Persistence.Repository;
using MediatR;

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
			readonly IMapper mapper;
			readonly IAsyncRespository<User> asyncRespository;

         public RegisterCommandHandler(IMapper mapper, IAsyncRespository<User> asyncRespository)
         {
				this.mapper = mapper;
				this.asyncRespository = asyncRespository;
         }

         public async Task<Result<Unit>> Handle(RegisterCommand request, CancellationToken cancellationToken)
         {
            var user = await asyncRespository.FindAsync(e => e.Email == request.User.Email);
            if (user == null)
            {
               CreatePasswordHash(request.User.Password, out byte[] passwordHash, out byte[] passwordSalt);
               var newUser = mapper.Map<User>(request.User);               
               newUser.PasswordHash = passwordHash;
               newUser.PasswordSalt = passwordSalt;
               await asyncRespository.AddAsync(newUser);
               if (newUser.IRN == Guid.Empty)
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
