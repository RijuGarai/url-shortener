using url_shortener.server.Models;

namespace url_shortener.server.Repos
{
	public interface IDiagnosticsRepository
	{
		Task<DatabaseStatus> CheckConnectionAsync();
	}
}