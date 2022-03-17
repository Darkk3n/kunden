using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Update
	{
      public class Command : IRequest<Unit>
      {
         public Customer Customer { get; set; }
      }

      public class UpdateCommandHandler : IRequestHandler<Command, Unit>
      {
         readonly IAsyncRespository<Customer> asyncRespository;

         public UpdateCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.UpdateAsync(request.Customer);
            return Unit.Value;
         }
      }
   }
}
