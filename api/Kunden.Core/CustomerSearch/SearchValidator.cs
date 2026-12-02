using FluentValidation;

namespace Kunden.Core.CustomerSearch
{
	public class SearchValidator : AbstractValidator<Search.Command>
	{
		public SearchValidator()
		{
			RuleFor(c => c.SearchKeys)
				.NotEmpty();
		}
	}
}
