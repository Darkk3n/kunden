using Kunden.Api.Shared;
using Kunden.Core.CustomersRates;
using Kunden.Domain.Customers;
using Microsoft.AspNetCore.Mvc;

namespace Kunden.Api.CustomersRates
{
   [ApiController]
   [Route("api/[controller]")]
   public class CustomersRatesController : BaseController
   {
      [HttpGet(nameof(GetAll))]
      public async Task<IActionResult> GetAll(Guid customerIRN)
      {
         return Ok(await Mediator.Send(new GetAll.Command { CustomerIRN = customerIRN }));
      }

      [HttpPost]
      public async Task<IActionResult> Create(CustomerRate customerRate)
      {
         await Mediator.Send(new Create.Command { CustomerRate = customerRate });
         return Ok();
      }

      [HttpPut]
      public async Task<IActionResult> Put(CustomerRate customerRate)
      {
         return await Mediator.Send(new Update.Command { CustomerRate = customerRate }) ? Ok() : NotFound();
      }

      [HttpDelete]
      public async Task<IActionResult> Delete(Guid irn)
      {
         return await Mediator.Send(new Delete.Command { IRN = irn }) ? Ok() : NotFound();
      }
   }
}
