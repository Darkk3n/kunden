using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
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
         readonly IAsyncRespository<Customer> asyncRespository;

         public GetCommandHandler(IAsyncRespository<Customer> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Customer> Handle(Command request, CancellationToken cancellationToken)
         {
            return await asyncRespository.GetByIdAsync(request.IRN);
         }
      }
   }
}
