using FluentValidation;

namespace Kunden.Core.Authentication
{
	public class RegisterValidator : AbstractValidator<Register.RegisterCommand>
	{
		public RegisterValidator()
		{
			RuleFor(c => c.User.Email)
				.EmailAddress()
				.NotEmpty();
			RuleFor(c => c.User.FirstName).NotEmpty();
			RuleFor(c => c.User.Password)
				.NotEmpty()
				.MinimumLength(8);
			RuleFor(c => c.User.Sex).IsInEnum();
		}
	}
}
