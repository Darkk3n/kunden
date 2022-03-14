using Kunden.Domain.Customers;
using Kunden.Persistence;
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
         readonly KundenDataContext context;

         public DeleteCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            context.Customers.Remove(new Customer() { IRN = request.IRN });
            await context.SaveChangesAsync(cancellationToken);
            return Unit.Value;
         }
      }
   }
}
