using Kunden.Core.Dtos;
using Kunden.Persistence.Customers;
using MediatR;

namespace Kunden.Core.Customers
{
   public class Get
   {
      public class Command : IRequest<CustomerAndAddressDto>
      {
         public Guid IRN { get; set; }
      }

      public class GetCommandHandler : IRequestHandler<Command, CustomerAndAddressDto>
      {
         readonly ICustomerRepository customerRepo;

         public GetCommandHandler(ICustomerRepository customerRepo)
         {
            this.customerRepo = customerRepo;
         }

         public async Task<CustomerAndAddressDto> Handle(Command request, CancellationToken cancellationToken)
         {
            var cust = await customerRepo.GetByIdAsync(request.IRN);
            var address = cust.CustomerAdresses.First();

            return new CustomerAndAddressDto
            {
               IRN = cust.IRN,
               FirstName = cust.FirstName,
               LastName = cust.LastName,
               BornDate = cust.BornDate,
               INE = cust.INE,
               RFC = cust.RFC,
               CURP = cust.CURP,
               CustomerIRN = cust.IRN,
               Addressirn = address.IRN,
               Address1 = address.Address1,
               Address2 = address.Address2,
               Address3 = address.Address3,
               City = address.City,
               PostalCode = address.PostalCode,
               State = address.State
            };
         }
      }
   }
}
