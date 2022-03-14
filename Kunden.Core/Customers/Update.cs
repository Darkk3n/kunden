using Kunden.Domain.Customers;
using Kunden.Persistence;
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
         readonly KundenDataContext context;

         public UpdateCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            //context.Customers.Dele(request.Customer);
            await context.SaveChangesAsync();
            return Unit.Value;
         }
      }
   }
}
