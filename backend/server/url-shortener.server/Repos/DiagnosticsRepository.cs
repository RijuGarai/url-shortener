using MongoDB.Bson;
using MongoDB.Driver;
using System.Diagnostics;
using url_shortener.server.Models;

namespace url_shortener.server.Repos
{
    public class DiagnosticsRepository : IDiagnosticsRepository
    {
        private readonly IMongoDatabase _database;

        public DiagnosticsRepository(IMongoClient mongoClient)
        {
            // Replace with your actual database name from configuration
            _database = mongoClient.GetDatabase("UrlShortenerDb");
        }

        public async Task<DatabaseStatus> CheckConnectionAsync()
        {
            var status = new DatabaseStatus
            {
                DatabaseName = _database.DatabaseNamespace.DatabaseName
            };

            var stopwatch = Stopwatch.StartNew();

            try
            {
                // Run the official MongoDB 'ping' command
                await _database.RunCommandAsync<BsonDocument>(new BsonDocument("ping", 1));

                stopwatch.Stop();
                status.Status = "Connected";
                status.PingTimeMs = stopwatch.Elapsed.TotalMilliseconds;
            }
            catch (Exception ex)
            {
                stopwatch.Stop();
                status.Status = "Disconnected";
                status.ErrorMessage = ex.Message;
            }

            return status;
        }
    }
}
