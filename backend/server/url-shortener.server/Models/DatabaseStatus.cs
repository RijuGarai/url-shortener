
namespace url_shortener.server.Models
{
	public class DatabaseStatus
	{
		public string Status { get; set; } = "Unknown";
		public string DatabaseName { get; set; } = string.Empty;
		public double? PingTimeMs { get; set; }
		public string? ErrorMessage { get; set; }
	}
}