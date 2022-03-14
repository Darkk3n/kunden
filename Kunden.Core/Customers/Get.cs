using Kunden.Domain.Customers;
using Kunden.Persistence;
using MediatR;

namespace Kunden.Core.Customers
{
	public class Get
	{
      public class Command : IRequest<Customer>
      {
         public Guid IRN { get; set; }
      }

      public class GetCommandHandler : IRequestHandler<Command, Customer>
      {
         readonly KundenDataContext context;

         public GetCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<Customer> Handle(Command request, CancellationToken cancellationToken)
         {
            return await context.Customers.FindAsync(new { IRN = request.IRN});
         }
      }
   }
}
