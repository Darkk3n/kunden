using Kunden.Domain.Customers;
using Kunden.Domain.Users;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Persistence
{
	public class KundenDataContext : DbContext
   {
      public KundenDataContext(DbContextOptions options)
        : base(options)
      {
      }

      public DbSet<User> Users { get; set; }

      public DbSet<Customer> Customers { get; set; }		
	}
}