using Kunden.Domain.Models;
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
   }
}