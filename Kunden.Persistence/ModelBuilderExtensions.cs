using Kunden.Domain.Customers;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Persistence
{
	public static class ModelBuilderExtensions
	{
      public static void Seed(this ModelBuilder modelBuilder)
      {
         modelBuilder.Entity<Customer>().HasData(
             new Customer
             {
                IRN = Guid.NewGuid(),
                FirstName = "William",
                LastName = "Shakespeare",
                ActiveFlag = true,
                CURP = "GORF90",
                RFC = "GORF90",
             },
             new Customer
             {
                IRN = Guid.NewGuid(),
                FirstName = "Steve",
                LastName = "Jobs",
                ActiveFlag = true,
                CURP = "GORF90",
                RFC = "GORF90",
             },
             new Customer
             {
                IRN = Guid.NewGuid(),
                FirstName = "Porfirio",
                LastName = "Diaz",
                ActiveFlag = true,
                CURP = "GORF90",
                RFC = "GORF90",
             }
         );
      }
   }
}
