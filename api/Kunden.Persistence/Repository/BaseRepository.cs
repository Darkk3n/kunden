using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;

namespace Kunden.Persistence.Repository
{
   public class BaseRepository<T> : IAsyncRespository<T> where T : class
   {
      protected readonly KundenDataContext _dbContext;

      public BaseRepository(KundenDataContext dbContext)
      {
         _dbContext = dbContext;
      }

      public virtual async Task<T> GetByIdAsync(Guid guid)
      {
         return await _dbContext.Set<T>().FindAsync(guid);
      }

      public virtual async Task<ICollection<T>> GetAllAsync()
      {
         return await _dbContext.Set<T>().ToListAsync();
      }

      public async Task<T> AddAsync(T entity)
      {
         await _dbContext.Set<T>().AddAsync(entity);
         await _dbContext.SaveChangesAsync();
         return entity;
      }

      // Returns false when the row does not exist (the UPDATE affected 0 rows); any other database
      // error propagates.
      public async Task<bool> UpdateAsync(T entity)
      {
         _dbContext.Update(entity);
         try
         {
            await _dbContext.SaveChangesAsync();
            return true;
         }
         catch (DbUpdateConcurrencyException)
         {
            return false;
         }
      }

      public async Task DeleteAsync(T entity)
      {
         _dbContext.Set<T>().Remove(entity);
         await _dbContext.SaveChangesAsync();
      }

      public async Task<T> FindAsync(Expression<Func<T, bool>> predicate)
      {
         return await _dbContext.Set<T>().SingleOrDefaultAsync(predicate);
      }
   }
}
