using System.ComponentModel.DataAnnotations;

namespace Kunden.Domain.Models
{
   public class User
   {
      [Key]
      public Guid IRN { get; set; }
      public string FirstName { get; set; }
      public string LastName { get; set; }
      public string Email { get; set; }
      public string Password { get; set; }
      public DateTime BornDate { get; set; }
      public int Sex { get; set; }
   }
}