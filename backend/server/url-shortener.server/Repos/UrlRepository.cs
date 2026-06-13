using MongoDB.Driver;
using url_shortener.server.Models;

namespace url_shortener.server.Repos;

public class UrlRepository : IUrlRepository
{
    private readonly IMongoCollection<UrlItem> _urls;

    public UrlRepository(IMongoClient mongoClient)
    {
        // Using the same database name we used in the Diagnostics check
        var database = mongoClient.GetDatabase("UrlShortenerDb");
        _urls = database.GetCollection<UrlItem>("Urls");
    }

    public async Task<List<UrlItem>> GetAllAsync() =>
        await _urls.Find(_ => true).ToListAsync();

    public async Task<UrlItem?> GetByIdAsync(string id) =>
        await _urls.Find(x => x.Id == id).FirstOrDefaultAsync();

    public async Task<UrlItem?> GetByShortCodeAsync(string shortCode) =>
        await _urls.Find(x => x.ShortCode == shortCode).FirstOrDefaultAsync();

    public async Task CreateAsync(UrlItem newUrl) =>
        await _urls.InsertOneAsync(newUrl);

    public async Task UpdateAsync(string id, UrlItem updatedUrl) =>
        await _urls.ReplaceOneAsync(x => x.Id == id, updatedUrl);

    public async Task DeleteAsync(string id) =>
        await _urls.DeleteOneAsync(x => x.Id == id);

    // Atomically increments the click counter by 1
    public async Task IncrementClickAsync(string shortCode)
    {
        var update = Builders<UrlItem>.Update.Inc(x => x.Clicks, 1);
        await _urls.UpdateOneAsync(x => x.ShortCode == shortCode, update);
    }
}