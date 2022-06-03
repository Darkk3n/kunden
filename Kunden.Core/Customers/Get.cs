using System.ComponentModel;
using Kunden.Core.Dtos;
using Kunden.Domain.Customers;
using Kunden.Persistence.Customers;
using MediatR;

namespace Kunden.Core.Customers
{
   public class Get
   {
      public class Command : IRequest<CustomerDto>
      {
         public Guid IRN { get; set; }
      }

      public class GetCommandHandler : IRequestHandler<Command, CustomerDto>
      {
         readonly ICustomerRepository customerRepo;

         public GetCommandHandler(ICustomerRepository customerRepo)
         {
            this.customerRepo = customerRepo;
         }

         public async Task<CustomerDto> Handle(Command request, CancellationToken cancellationToken)
         {
            var cust = await customerRepo.GetByIdAsync(request.IRN);
            var bornDateOnly = new DateOnly(cust.BornDate.Year, cust.BornDate.Month, cust.BornDate.Day);
            var address = cust.CustomerAdresses.First();

            var result = new CustomerDto
            {
               IRN = cust.IRN,
               FirstName = cust.FirstName,
               LastName = cust.LastName,
               BornDate = bornDateOnly,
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
               State = address.State,
            };
            foreach (var rate in cust.CustomerRates)
            {
               result.Rates.Add(new CustomerRateDto
               {
                  IRN = rate.IRN,
                  EventDate = new DateOnly(rate.EventDate.Year, rate.EventDate.Month, rate.EventDate.Day),
                  Rate = rate.Rate,
                  Comments = rate.Comments
               });
            }
            return result;
         }
      }
   }
}
