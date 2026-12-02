using Kunden.Domain.Shared;

namespace Kunden.Domain.Users
{
	public class UserDto
	{
      public string Email { get; set; }
      public string FirstName { get; set; }
      public string LastName { get; set; }
      public string Password { get; set; }
      public DateTime BornDate { get; set; }
      public SexType Sex { get; set; }
   }

   public static class UserMapper
   {
      // The password is not copied: callers set PasswordHash / PasswordSalt themselves.
      public static User ToEntity(UserDto dto) => new User
      {
         Email = dto.Email,
         FirstName = dto.FirstName,
         LastName = dto.LastName,
         BornDate = dto.BornDate,
         Sex = dto.Sex
      };
   }
}
