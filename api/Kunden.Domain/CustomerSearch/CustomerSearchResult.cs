using System.Linq.Expressions;
using Kunden.Domain.Customers;

namespace Kunden.Domain.CustomerSearch
{
   public class CustomerSearchResult
   {
      public Guid IRN { get; set; }

      public string INE { get; set; }

      public string CURP { get; set; }

      public string RFC { get; set; }

      public string FirstName { get; set; }

      public string LastName { get; set; }

      public decimal Rating { get; set; }
   }

   public static class CustomerSearchMapper
   {
      // Used as an EF projection; the average rating is computed in SQL (0 when unrated).
      public static readonly Expression<Func<Customer, CustomerSearchResult>> ToResult = c => new CustomerSearchResult
      {
         IRN = c.IRN,
         INE = c.INE,
         CURP = c.CURP,
         RFC = c.RFC,
         FirstName = c.FirstName,
         LastName = c.LastName,
         Rating = c.CustomerRates.Any() ? c.CustomerRates.Average(r => r.Rate) : 0m
      };
   }
}
