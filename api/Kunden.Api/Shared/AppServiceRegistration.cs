using FluentValidation;
using Kunden.Api.Shared.PipelineBehaviors;
using Kunden.Core.Users;
using MediatR;

namespace Kunden.Api.Shared
{
   public static class AppServiceRegistration
	{
      public static IServiceCollection AddApplicationServices(this IServiceCollection services)
      {
         services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Create.Handler).Assembly));
         services.AddValidatorsFromAssembly(typeof(Create.Handler).Assembly);
         services.AddTransient(typeof(IPipelineBehavior<,>), typeof(ValidationBehaviour<,>));
         services.AddTransient(typeof(IPipelineBehavior<,>), typeof(LoggingBehaviour<,>));
         return services;
      }
   }
}
