using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.CustomersRates
{
	public class Create
	{
      public class Command : IRequest
      {
         public CustomerRate CustomerRate { get; set; }
      }

      public class CreateCommandHandler : IRequestHandler<Command>
      {
         readonly IAsyncRespository<CustomerRate> asyncRespository;

         public CreateCommandHandler(IAsyncRespository<CustomerRate> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.AddAsync(request.CustomerRate);
            return Unit.Value;
         }
      }
   }
}
