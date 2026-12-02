using Kunden.Persistence.Customers;
using Kunden.Persistence.Repository;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Kunden.Persistence
{
   public static class PersistenceServiceRegistration
   {
      public static IServiceCollection AddPersistenceServices(this IServiceCollection services, IConfiguration configuration)
      {
         services.AddDbContext<KundenDataContext>(options =>
             options.UseNpgsql(configuration.GetConnectionString("KundenConnectionString")));
         services.AddScoped(typeof(IAsyncRespository<>), typeof(BaseRepository<>));
         services.AddScoped<ICustomerRepository, CustomerRepository>();
         return services;
      }
   }
}
