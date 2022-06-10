using FluentValidation;

namespace Kunden.Core.Users
{
	public class UpdateValidator : AbstractValidator<Update.Command>
	{
		public UpdateValidator()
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
