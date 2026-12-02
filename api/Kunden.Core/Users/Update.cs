using Kunden.Domain.Users;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Users
{
   public class Update
   {
      public class Command : IRequest<Unit>
      {
         public UserDto User { get; set; }
      }

      public class UpdateCommandHandler : IRequestHandler<Command, Unit>
      {
         readonly IAsyncRespository<User> asyncRespository;

         public UpdateCommandHandler(IAsyncRespository<User> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            var user = await asyncRespository.FindAsync(e => e.Email == request.User.Email);
            //await asyncRespository.UpdateAsync(request.User);
            return Unit.Value;
         }
      }
   }
}
