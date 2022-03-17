using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Create
	{
      public class Command : IRequest
      {
         public Customer Customer { get; set; }
      }

      public class CreateCommandHandler : IRequestHandler<Command>
      {
         readonly IAsyncRespository<Customer> asyncRespository;

         public CreateCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.AddAsync(request.Customer);            
            return Unit.Value;
         }
      }
   }
}
