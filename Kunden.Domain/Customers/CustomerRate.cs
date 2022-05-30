using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Kunden.Domain.Customers
{
   public class CustomerRate
   {
      [Key]
      public Guid IRN { get; set; }

      [ForeignKey(nameof(CustomerIRN))]
      public Guid CustomerIRN { get; set; }

      //[NotMapped]
      //public Customer Customer { get; set; }

      [Required]
      public DateOnly EventDate { get; set; }

      [Required]
      [MinLength(0)]
      public decimal Rate { get; set; }

      [MaxLength(255)]
      public string Comments { get; set; }
   }
}
