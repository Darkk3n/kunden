using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.CustomersRates
{
   public class Update
   {
      // Returns false when no record has that IRN.
      public class Command : IRequest<bool>
      {
         public CustomerRate CustomerRate { get; set; }
      }

      public class UpdateCommandHandler : IRequestHandler<Command, bool>
      {
         readonly IAsyncRespository<CustomerRate> asyncRespository;

         public UpdateCommandHandler(IAsyncRespository<CustomerRate> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<bool> Handle(Command request, CancellationToken cancellationToken)
         {
            return await asyncRespository.UpdateAsync(request.CustomerRate);
         }
      }
   }
}
