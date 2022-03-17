using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Delete
	{
      public class Command : IRequest<Unit>
      {
         public Guid IRN { get; set; }
      }

      public class DeleteCommandHandler : IRequestHandler<Command, Unit>
      {
         readonly IAsyncRespository<Customer> asyncRespository;

         public DeleteCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.DeleteAsync(new Customer() { IRN = request.IRN });
            return Unit.Value;
         }
      }
   }
}
