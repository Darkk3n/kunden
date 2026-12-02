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
                IRN = new Guid("00000000-0000-0000-0000-000000000001"),
                FirstName = "William",
                LastName = "Shakespeare",
                ActiveFlag = true,
                INE = "02845820940",
                CURP = "GORF90",
                RFC = "GORF90",
                BornDate = new DateTime(2022, 1, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000002"),
                FirstName = "Steve",
                LastName = "Jobs",
                ActiveFlag = true,
                INE = "0456859203",
                CURP = "AURG88",
                RFC = "AURG88",
                BornDate = new DateTime(2022, 2, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000003"),
                FirstName = "Porfirio",
                LastName = "Diaz",
                ActiveFlag = true,
                INE = "019848939",
                CURP = "GAHY90",
                RFC = "GAHY90",
                BornDate = new DateTime(2022, 3, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000004"),
                FirstName = "Bill",
                LastName = "Gates",
                ActiveFlag = true,
                INE = "05739583",
                CURP = "AURG88",
                RFC = "AURG88",
                BornDate = new DateTime(2022, 4, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000005"),
                FirstName = "Bill",
                LastName = "Johnson",
                ActiveFlag = true,
                INE = "07736748",
                CURP = "MORM90",
                RFC = "MORM90",
                BornDate = new DateTime(2022, 4, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000006"),
                FirstName = "John",
                LastName = "Doe",
                ActiveFlag = true,
                INE = "0284939",
                CURP = "IAZO19",
                RFC = "IAZO19",
                BornDate = new DateTime(2022, 5, 1)
             },
             new Customer
             {
                IRN = new Guid("00000000-0000-0000-0000-000000000007"),
                FirstName = "Jane",
                LastName = "Doe",
                ActiveFlag = true,
                INE = "017486728",
                CURP = "IRPQ93",
                RFC = "IRPQ93",
                BornDate = new DateTime(2022, 5, 1)
             }
         );
      }
   }
}
