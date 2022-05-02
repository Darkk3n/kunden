using Kunden.Domain.Customers;
using Kunden.Persistence.Repository;

namespace Kunden.Persistence.Customers
{
   public interface ICustomerRepository : IAsyncRespository<Customer>
   {

   }
}