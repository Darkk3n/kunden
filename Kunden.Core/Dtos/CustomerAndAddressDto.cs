namespace Kunden.Core.Dtos
{
   public class CustomerAndAddressDto
   {
      public Guid IRN { get; set; }

      public string INE { get; set; }

      public string CURP { get; set; }

      public string RFC { get; set; }

      public string FirstName { get; set; }

      public string LastName { get; set; }

      public DateTime BornDate { get; set; }

      //Address
      public Guid CustomerIRN { get; set; }

      public Guid Addressirn { get; set; }

      public string Address1 { get; set; }

      public string Address2 { get; set; }

      public string Address3 { get; set; }

      public string City { get; set; }

      public string State { get; set; }

      public string PostalCode { get; set; }
   }
}