using Kunden.Domain.Customers;
using Kunden.Persistence.Customers;
using Kunden.Persistence.Repository;
using MediatR;

namespace Kunden.Core.Customers
{
   public class GetAll
   {
      public class Command : IRequest<ICollection<Customer>>
      {
      }

      public class GetAllCommandHandler : IRequestHandler<Command, ICollection<Customer>>
      {
         readonly ICustomerRepository customerRepo;

         public GetAllCommandHandler(ICustomerRepository customerRepo)
         {
            this.customerRepo = customerRepo;
         }

         public async Task<ICollection<Customer>> Handle(Command request, CancellationToken cancellationToken)
         {
            return await customerRepo.GetAllAsync();
         }
      }
   }
}
