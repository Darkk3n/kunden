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
         .Include(s => s.CustomerRates)
         .Where(c => c.IRN == guid)
         .FirstOrDefaultAsync();
      }

      public async Task<ICollection<CustomerRate>> GetAllRatesAsync(Guid customerIRN)
      {
         var customer = await context.Customers
         .Include(r => r.CustomerRates)
         .Where(c => c.IRN == customerIRN)
         .FirstOrDefaultAsync();
         return customer.CustomerRates;
      }
   }
}