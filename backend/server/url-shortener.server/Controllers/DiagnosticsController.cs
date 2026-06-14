using Microsoft.AspNetCore.Mvc;
using url_shortener.server.Repos;

namespace url_shortener.server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DiagnosticsController(IDiagnosticsRepository diagnosticsRepository) : ControllerBase
    {
        private readonly IDiagnosticsRepository _diagnosticsRepository = diagnosticsRepository;

        [HttpGet("db-check")]
        public async Task<IActionResult> GetDatabaseCheck()
        {
            var result = await _diagnosticsRepository.CheckConnectionAsync();

            if (result.Status == "Connected")
            {
                return Ok(result);
            }

            // Return a 503 Service Unavailable if the database is down
            return StatusCode(StatusCodes.Status503ServiceUnavailable, result);
        }
    }
}
