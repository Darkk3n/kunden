using Kunden.Core.Users;
using Kunden.Domain.Models;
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
         return Ok(await Mediator.Send(new Create.Command { User = user }));
      }
   }
}