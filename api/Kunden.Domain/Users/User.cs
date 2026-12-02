using System.ComponentModel.DataAnnotations;
using Kunden.Domain.Shared;

namespace Kunden.Domain.Users
{
   public class User
   {
      [Key]
      public Guid IRN { get; set; }
      public string FirstName { get; set; }
      public string LastName { get; set; }
      public string Email { get; set; }
      //public string Password { get; set; }
      public DateTime BornDate { get; set; }
      public SexType Sex { get; set; }

		public byte[] PasswordHash { get; set; }

      public byte[] PasswordSalt { get; set; }
   }
}