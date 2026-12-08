using System.Linq.Expressions;
using Kunden.Domain.Customers;
using Kunden.Domain.CustomerSearch;
using Kunden.Persistence;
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
         readonly KundenDataContext dataContext;

         public GetAllCommandHandler(KundenDataContext dataContext)
         {
            this.dataContext = dataContext;
         }

         public async Task<IEnumerable<CustomerSearchResult>> Handle(Command request, CancellationToken cancellationToken)
         {
            //https://github.com/scottksmith95/LINQKit
            return await dataContext.Customers
               .Where(ContainsKeys(request.SearchKeys))
               .Select(CustomerSearchMapper.ToResult)
               .ToListAsync(cancellationToken);
         }

         public static Expression<Func<Customer, bool>> ContainsKeys(params string[] keywords)
         {
            var predicate = PredicateBuilder.New<Customer>(false);
            // ILIKE: Postgres LIKE is case-sensitive (SQLite's was not), and the client sends lowercase keys.
            foreach (string keyword in keywords)
            {
               predicate = predicate.Or(p => EF.Functions.ILike(p.FirstName, $"%{keyword}%"));
               predicate = predicate.Or(p => EF.Functions.ILike(p.LastName, $"%{keyword}%"));
            }
            return predicate;
         }
      }
   }
}
