using Kunden.Persistence.Repository;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Persistence
{
   public static  class PersistenceServiceRegistration
	{
      public static IServiceCollection AddPersistenceServices(this IServiceCollection services, IConfiguration configuration)
      {
         services.AddDbContext<KundenDataContext>(options =>
             options.UseSqlite(configuration.GetConnectionString("KundenConnectionString")));
         services.AddScoped(typeof(IAsyncRespository<>), typeof(BaseRepository<>));
         return services;
      }
   }
}
