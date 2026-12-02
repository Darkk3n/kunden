using Kunden.Api.Shared;
using Kunden.Core.CustomerSearch;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.CustomerSearch
{
	[ApiController]
	[Route("api/[controller]")]
	public class CustomerSearchController : BaseController
	{
		[HttpGet(nameof(Search))]
		public async Task<IActionResult> Search([FromQuery] string[] searchKeys)
		{
			return Ok(await Mediator.Send(new Search.Command { SearchKeys = searchKeys }));
		}
	}
}
