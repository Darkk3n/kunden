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

      [Required]
      public DateTime EventDate { get; set; }

      [Required]
      [Column(TypeName = "decimal")]
      public decimal Rate { get; set; }

      [MaxLength(255)]
      public string Comments { get; set; }
   }
}
