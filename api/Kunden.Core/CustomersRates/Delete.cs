using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.CustomersRates
{
   public class Delete
   {
      // Returns false when no CustomerRate has that IRN.
      public class Command : IRequest<bool>
      {
         public Guid IRN { get; set; }
      }

      public class DeleteCommandHandler : IRequestHandler<Command, bool>
      {
         readonly IAsyncRespository<CustomerRate> asyncRespository;

         public DeleteCommandHandler(IAsyncRespository<CustomerRate> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<bool> Handle(Command request, CancellationToken cancellationToken)
         {
            var entity = await asyncRespository.GetByIdAsync(request.IRN);
            if (entity == null)
            {
               return false;
            }
            await asyncRespository.DeleteAsync(entity);
            return true;
         }
      }
   }
}
