using FluentValidation;

namespace Kunden.Core.Authentication
{
	public class LoginValidator : AbstractValidator<Login.LoginCommand>
	{
		public LoginValidator()
		{
			RuleFor(c => c.User.Email).EmailAddress();
			RuleFor(c=> c.User.Password)
				.NotEmpty()
				.MinimumLength(8);
		}
	}
}
