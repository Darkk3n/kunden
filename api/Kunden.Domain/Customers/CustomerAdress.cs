using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Kunden.Domain.Customers
{
   public class CustomerAdress
   {
      [Key]
      public Guid IRN { get; set; }

      [ForeignKey(nameof(CustomerIRN))]
      public Guid CustomerIRN { get; set; }

      [NotMapped]
      public Customer Customer { get; set; }

      public string Address1 { get; set; }

      public string Address2 { get; set; }

      public string Address3 { get; set; }

      public string City { get; set; }

      public string State { get; set; }

      public string PostalCode { get; set; }

   }
}
