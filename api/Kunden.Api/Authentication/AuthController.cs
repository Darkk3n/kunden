using Kunden.Api.Shared;
using Kunden.Core.Authentication;
using Kunden.Domain.Authentication;
using Kunden.Domain.Users;
using Kunden.Persistence;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.Authentication
{
   [ApiController]
   [Route("api/[controller]")]
   public class AuthController : BaseController
   {
      private readonly IConfiguration configuration;
      private readonly KundenDataContext context;

      public AuthController(IConfiguration configuration, KundenDataContext context)
      {
         this.configuration = configuration;
         this.context = context;
      }

      [HttpPost(nameof(Register))]
      public async Task<IActionResult> Register(UserDto request)
      {
         return HandleResult(await Mediator.Send(new Register.RegisterCommand { User = request }));
      }

      [HttpPost(nameof(Login))]
      public async Task<ActionResult<string>> Login(UserAuthDto request)
      {
         return HandleResult(await Mediator.Send(new Login.LoginCommand { User = request }));
      }

      [HttpPost(nameof(ResetPassword))]
      public async Task<IActionResult> ResetPassword(string email, string passWord)
      {
         return Ok();
      }
   }
}
