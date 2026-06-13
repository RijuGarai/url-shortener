using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace url_shortener.server.Models
{
    public class UrlItem
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string OriginalUrl { get; set; } = null!;

        public string ShortCode { get; set; } = null!;

        public int Clicks { get; set; } = 0;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
