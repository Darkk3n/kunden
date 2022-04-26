using Kunden.Domain.Customers;
using Kunden.Persistence.Customers;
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
         readonly ICustomerRepository customerRepo;

         public GetCommandHandler(ICustomerRepository customerRepo)
         {
            this.customerRepo = customerRepo;
         }

         public async Task<Customer> Handle(Command request, CancellationToken cancellationToken)
         {
            return await customerRepo.GetByIdAsync(request.IRN);
         }
      }
   }
}
