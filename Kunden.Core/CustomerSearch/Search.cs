using System.Linq.Expressions;
using AutoMapper;
using Kunden.Domain.Customers;
using Kunden.Domain.CustomerSearch;
using Kunden.Persistence;
using Kunden.Persistence.Repository;
using LinqKit;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Core.CustomerSearch
{
   public class Search
   {
      public class Command : IRequest<IEnumerable<CustomerSearchResult>>
      {
         public string[] SearchKeys { get; set; }
      }

      public class GetAllCommandHandler : IRequestHandler<Command, IEnumerable<CustomerSearchResult>>
      {
         readonly IAsyncRespository<Customer> asyncRespository;
         readonly IMapper mapper;
         readonly KundenDataContext dataContext;

         public GetAllCommandHandler(IMapper mapper, KundenDataContext dataContext)
         {
            this.mapper = mapper;
            this.dataContext = dataContext;
         }

         public async Task<IEnumerable<CustomerSearchResult>> Handle(Command request, CancellationToken cancellationToken)
         {
            //https://github.com/scottksmith95/LINQKit
            var customers = await dataContext.Customers
               .Include(e => e.CustomerRates)
               .Where(ContainsKeys(request.SearchKeys))
               .ToListAsync();
            return mapper.Map<IEnumerable<CustomerSearchResult>>(customers);
         }

         public static Expression<Func<Customer, bool>> ContainsKeys(params string[] keywords)
         {
            var predicate = PredicateBuilder.New<Customer>(false);
            foreach (string keyword in keywords)
            {
               predicate = predicate.Or(p => EF.Functions.Like(p.FirstName, $"%{keyword}%"));
               predicate = predicate.Or(p => EF.Functions.Like(p.LastName, $"%{keyword}%"));
            }
            return predicate;
         }
      }
   }
}
