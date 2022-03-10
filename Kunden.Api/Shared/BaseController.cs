using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.Shared
{
   [ApiController]
   [Route("[controller]")]
   public class BaseController : ControllerBase
   {
      private readonly IMediator mediator;
      protected IMediator Mediator => mediator ?? HttpContext.RequestServices.GetService<IMediator>();
   }
}