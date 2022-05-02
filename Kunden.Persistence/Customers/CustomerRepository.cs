using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Persistence.Customers
{
   public class CustomerRepository : BaseRepository<Customer>, ICustomerRepository
   {
      private readonly KundenDataContext context;

      public CustomerRepository(KundenDataContext context)
        : base(context)
      {
         this.context = context;
      }

      public override async Task<ICollection<Customer>> GetAllAsync() => await context.Customers.Include(r => r.CustomerAdresses).ToListAsync();

      public override async Task<Customer> GetByIdAsync(Guid guid)
      {
         return await context.Customers
         .Include(r => r.CustomerAdresses)
         .Where(c => c.IRN == guid)
         .FirstOrDefaultAsync();
      }
   }
}