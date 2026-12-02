using Kunden.Api.Shared;
using Kunden.Core.Users;
using Kunden.Domain.Users;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.Controllers
{
	[ApiController]
   [Route("api/[controller]")]
   public class UsersController : BaseController
   {
      [HttpPost]
      public async Task<IActionResult> Create(User user)
      {
         await Mediator.Send(new Create.Command { User = user });
         return Ok();
      }

      [HttpGet(nameof(GetAll))]
      public async Task<IActionResult> GetAll()
      {
         return Ok(await Mediator.Send(new GetAll.Command {  }));
      }

      //[HttpPost]
      //public async Task<IActionResult> UpdatePasword(User user)
      //{
      //   return Ok(await Mediator.Send(new UpdatePassword.Command { User = user }));
      //}

      [HttpPut]
      public async Task<IActionResult> Put(UserDto user)
      {
         return Ok(await Mediator.Send(new Update.Command { User = user }));
      }
   }
}