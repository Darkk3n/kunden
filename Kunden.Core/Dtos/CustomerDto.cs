using System.Linq.Expressions;
using Kunden.Domain.Customers;

namespace Kunden.Core.Dtos
{
   public class CustomerDto
   {
      public CustomerDto()
      {
         CustomerRates = new List<CustomerRateDto>();
      }

      public Guid IRN { get; set; }

      public string INE { get; set; }

      public string CURP { get; set; }

      public string RFC { get; set; }

      public string FirstName { get; set; }

      public string LastName { get; set; }

      public DateOnly BornDate { get; set; }

      //Address
      public Guid CustomerIRN { get; set; }

      public Guid Addressirn { get; set; }

      public string Address1 { get; set; }

      public string Address2 { get; set; }

      public string Address3 { get; set; }

      public string City { get; set; }

      public string State { get; set; }

      public string PostalCode { get; set; }

      public ICollection<CustomerRateDto> CustomerRates { get; set; }
   }

   public static class CustomerMapper
   {
      // Used as an EF projection: the form edits a single address, so the first one fills the
      // flat address fields (empty when the customer has none).
      public static readonly Expression<Func<Customer, CustomerDto>> ToDto = c => new CustomerDto
      {
         IRN = c.IRN,
         INE = c.INE,
         CURP = c.CURP,
         RFC = c.RFC,
         FirstName = c.FirstName,
         LastName = c.LastName,
         BornDate = DateOnly.FromDateTime(c.BornDate),
         CustomerIRN = c.IRN,
         Addressirn = c.CustomerAdresses.Select(a => a.IRN).FirstOrDefault(),
         Address1 = c.CustomerAdresses.Select(a => a.Address1).FirstOrDefault(),
         Address2 = c.CustomerAdresses.Select(a => a.Address2).FirstOrDefault(),
         Address3 = c.CustomerAdresses.Select(a => a.Address3).FirstOrDefault(),
         City = c.CustomerAdresses.Select(a => a.City).FirstOrDefault(),
         State = c.CustomerAdresses.Select(a => a.State).FirstOrDefault(),
         PostalCode = c.CustomerAdresses.Select(a => a.PostalCode).FirstOrDefault(),
         CustomerRates = c.CustomerRates
            .Select(r => new CustomerRateDto
            {
               IRN = r.IRN,
               EventDate = DateOnly.FromDateTime(r.EventDate),
               Rate = r.Rate,
               Comments = r.Comments
            })
            .ToList()
      };
   }
}
