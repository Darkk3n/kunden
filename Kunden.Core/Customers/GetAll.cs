using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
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
         readonly IAsyncRespository<Customer> asyncRespository;

         public GetAllCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<IEnumerable<Customer>> Handle(Command request, CancellationToken cancellationToken)
         {
            return await asyncRespository.GetAllAsync();
         }
      }
   }
}
