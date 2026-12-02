using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Update
	{
      // Returns false when no record has that IRN.
      public class Command : IRequest<bool>
      {
         public Customer Customer { get; set; }
      }

      public class UpdateCommandHandler : IRequestHandler<Command, bool>
      {
         readonly IAsyncRespository<Customer> asyncRespository;

         public UpdateCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<bool> Handle(Command request, CancellationToken cancellationToken)
         {
            return await asyncRespository.UpdateAsync(request.Customer);
         }
      }
   }
}
