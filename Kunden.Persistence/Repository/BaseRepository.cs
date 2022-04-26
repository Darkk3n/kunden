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
         try
         {
            await _dbContext.Set<T>().AddAsync(entity);
            await _dbContext.SaveChangesAsync();
         }
         catch (Exception ex)
         {

         }
         return entity;
      }

      public async Task UpdateAsync(T entity)
      {
         try
         {
            _dbContext.Entry(entity).State = EntityState.Modified;
            await _dbContext.SaveChangesAsync();
         }
         catch (Exception ex)
         {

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
