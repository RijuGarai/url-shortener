using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using url_shortener.server.Models;
using url_shortener.server.Repos;

namespace url_shortener.server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UrlsController : ControllerBase
    {
        private readonly IUrlRepository _repository;

        public UrlsController(IUrlRepository repository)
        {
            _repository = repository;
        }

        [HttpGet]
        public async Task<IActionResult> Get() => Ok(await _repository.GetAllAsync());

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] CreateUrlRequest request)
        {
            // Generate a random 6-character short code
            var shortCode = Guid.NewGuid().ToString().Substring(0, 6);

            var newUrl = new UrlItem
            {
                OriginalUrl = request.OriginalUrl,
                ShortCode = shortCode
            };

            await _repository.CreateAsync(newUrl);
            return Ok(newUrl);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(string id, [FromBody] UpdateUrlRequest request)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing is null) return NotFound();

            existing.OriginalUrl = request.OriginalUrl;
            await _repository.UpdateAsync(id, existing);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            await _repository.DeleteAsync(id);
            return NoContent();
        }
    }

    // Data Transfer Objects (DTOs) for incoming requests
    public record CreateUrlRequest { public string OriginalUrl { get; set; } = null!; }
    public record UpdateUrlRequest { public string OriginalUrl { get; set; } = null!; }
}
