using System.ComponentModel.DataAnnotations;
using System.Linq.Expressions;

namespace Kunden.Domain.Customers
{
   public class Customer
   {
      [Key]
      public Guid IRN { get; set; }

      public string INE { get; set; }

      public string CURP { get; set; }

      public string RFC { get; set; }

      public string FirstName { get; set; }

      public string LastName { get; set; }

      public DateTime BornDate { get; set; }

      public bool ActiveFlag { get; set; }

      public ICollection<CustomerAdress> CustomerAdresses { get; set; }

      public ICollection<CustomerRate> CustomerRates { get; set; }
   }
}