using Kunden.Domain.Customers;
using Kunden.Persistence.Customers;
using MediatR;

namespace Kunden.Core.CustomersRates
{
   public class GetAll
   {
      public class Command : IRequest<ICollection<CustomerRate>>
      {
         public Guid CustomerIRN { get; set; }
      }

      public class GetAllCommandHandler : IRequestHandler<Command, ICollection<CustomerRate>>
      {
         readonly ICustomerRepository customerRepo;

         public GetAllCommandHandler(ICustomerRepository customerRepo)
         {
            this.customerRepo = customerRepo;
         }

         public async Task<ICollection<CustomerRate>> Handle(Command request, CancellationToken cancellationToken)
         {
            return await customerRepo.GetAllRatesAsync(request.CustomerIRN);
         }
      }
   }
}
