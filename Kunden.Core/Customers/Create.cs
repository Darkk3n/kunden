using Kunden.Domain.Customers;
using Kunden.Persistence;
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
         readonly KundenDataContext context;

         public CreateCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            context.Customers.Add(request.Customer);
            await context.SaveChangesAsync();
            return Unit.Value;
         }
      }
   }
}
