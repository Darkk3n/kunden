using System.Linq.Expressions;

namespace Kunden.Persistence.Repository
{
   public interface IAsyncRespository<T> where T : class
   {
      Task<T> GetByIdAsync(Guid guid);
      Task<ICollection<T>> GetAllAsync();
      Task<T> AddAsync(T entity);
      Task<bool> UpdateAsync(T entity);
      Task DeleteAsync(T entity);
      Task<T> FindAsync(Expression<Func<T, bool>> predicate);
   }
}
