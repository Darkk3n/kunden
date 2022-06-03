using System.ComponentModel;
using AutoMapper;
using Kunden.Core.Dtos;
using Kunden.Domain.Customers;
using Kunden.Persistence.Customers;
using MediatR;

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
         readonly ICustomerRepository customerRepo;
         readonly IMapper mapper;

         public GetCommandHandler(IMapper mapper, ICustomerRepository customerRepo)
         {
            this.mapper = mapper;
            this.customerRepo = customerRepo;
         }

         public async Task<CustomerDto> Handle(Command request, CancellationToken cancellationToken)
         {
            return mapper.Map<CustomerDto>(await customerRepo.GetByIdAsync(request.IRN));
         }
      }
   }
}
