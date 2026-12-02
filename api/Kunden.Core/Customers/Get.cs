using Kunden.Core.Dtos;
using Kunden.Persistence;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Core.Customers
{
   public class Get
   {
      public class Command : IRequest<CustomerDto>
      {
         public Guid IRN { get; set; }
      }

      public class GetCommandHandler : IRequestHandler<Command, CustomerDto>
      {
         readonly KundenDataContext dataContext;

         public GetCommandHandler(KundenDataContext dataContext)
         {
            this.dataContext = dataContext;
         }

         public async Task<CustomerDto> Handle(Command request, CancellationToken cancellationToken)
         {
            return await dataContext.Customers
               .Where(c => c.IRN == request.IRN)
               .Select(CustomerMapper.ToDto)
               .FirstOrDefaultAsync(cancellationToken);
         }
      }
   }
}
