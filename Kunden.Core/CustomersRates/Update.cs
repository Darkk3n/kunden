using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.CustomersRates
{
   public class Update
   {
      public class Command : IRequest<Unit>
      {
         public CustomerRate CustomerRate { get; set; }
      }

      public class UpdateCommandHandler : IRequestHandler<Command, Unit>
      {
         readonly IAsyncRespository<CustomerRate> asyncRespository;

         public UpdateCommandHandler(IAsyncRespository<CustomerRate> asyncRespository)
         {
            this.asyncRespository = asyncRespository;
         }

         public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
         {
            await asyncRespository.UpdateAsync(request.CustomerRate);
            return Unit.Value;
         }
      }
   }
}
