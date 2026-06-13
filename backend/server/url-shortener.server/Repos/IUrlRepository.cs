using url_shortener.server.Models;

namespace url_shortener.server.Repos
{
    public interface IUrlRepository
    {
        Task<List<UrlItem>> GetAllAsync();
        Task<UrlItem?> GetByIdAsync(string id);
        Task<UrlItem?> GetByShortCodeAsync(string shortCode);
        Task CreateAsync(UrlItem newUrl);
        Task UpdateAsync(string id, UrlItem updatedUrl);
        Task DeleteAsync(string id);
        Task IncrementClickAsync(string shortCode);
    }
}
