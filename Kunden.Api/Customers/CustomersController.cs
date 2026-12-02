using Kunden.Api.Shared;
using Kunden.Core.Customers;
using Kunden.Domain.Customers;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.Customers
{
   [ApiController]
   [Route("api/[controller]")]
   public class CustomersController : BaseController
   {
      [HttpGet(nameof(GetAll))]
      public async Task<IActionResult> GetAll()
      {
         return Ok(await Mediator.Send(new GetAll.Command { }));
      }

      [HttpGet("{irn}")]
      public async Task<IActionResult> Get(Guid irn)
      {
         return Ok(await Mediator.Send(new Get.Command { IRN = irn }));
      }

      [HttpPost]
      public async Task<IActionResult> Create(Customer customer)
      {
         await Mediator.Send(new Create.Command { Customer = customer });
         return Ok();
      }

      [HttpPut("{irn}")]
      public async Task<IActionResult> Put(Customer customer)
      {
         return await Mediator.Send(new Update.Command { Customer = customer }) ? Ok() : NotFound();
      }

      [HttpDelete("{irn}")]
      public async Task<IActionResult> Delete(Guid irn)
      {
         return await Mediator.Send(new Delete.Command { IRN = irn }) ? Ok() : NotFound();
      }
   }
}
