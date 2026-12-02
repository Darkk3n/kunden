namespace Kunden.Core.Dtos
{
   public class CustomerRateDto
   {
      public Guid IRN { get; set; }

      public DateOnly EventDate { get; set; }

      public decimal Rate { get; set; }

      public string Comments { get; set; }
   }
}