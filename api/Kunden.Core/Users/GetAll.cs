using Kunden.Domain.Users;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Users
{
   public class GetAll
   {
      public class Command : IRequest<IEnumerable<User>>
      {
      }

      public class GetAllCommandHandler : IRequestHandler<Command, IEnumerable<User>>
      {
         readonly IAsyncRespository<User> asyncRespository;

         public GetAllCommandHandler(IAsyncRespository<User> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<IEnumerable<User>> Handle(Command request, CancellationToken cancellationToken)
         {
            return await asyncRespository.GetAllAsync();
         }
      }
   }
}
