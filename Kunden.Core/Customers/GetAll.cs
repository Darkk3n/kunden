using Kunden.Domain.Customers;
using Kunden.Persistence;
using MediatR;

namespace Kunden.Core.Customers
{
	public class GetAll
	{
      public class Command : IRequest<IEnumerable<Customer>>
      {
      }

      public class GetAllCommandHandler : IRequestHandler<Command, IEnumerable<Customer>>
      {
         readonly KundenDataContext context;

         public GetAllCommandHandler(KundenDataContext context)
         {
            this.context = context;
         }

         public async Task<IEnumerable<Customer>> Handle(Command request, CancellationToken cancellationToken)
         {
            return await Task.FromResult(context.Customers);
         }
      }
   }
}
