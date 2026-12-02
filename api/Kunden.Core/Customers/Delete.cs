using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Delete
	{
      // Returns false when no Customer has that IRN.
      public class Command : IRequest<bool>
      {
         public Guid IRN { get; set; }
      }

      public class DeleteCommandHandler : IRequestHandler<Command, bool>
      {
         readonly IAsyncRespository<Customer> asyncRespository;

         public DeleteCommandHandler(IAsyncRespository<Customer> asyncRespository)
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
