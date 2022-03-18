using Kunden.Domain.Users;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Users
{
	public class Create
   {
      public class Command : IRequest
      {
         public User User { get; set; }
      }

      public class Handler : IRequestHandler<Command>
      {
         readonly IAsyncRespository<User> asyncRespository;

         public Handler(IAsyncRespository<User> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.AddAsync(request.User);
            return Unit.Value;
         }
      }
   }
}