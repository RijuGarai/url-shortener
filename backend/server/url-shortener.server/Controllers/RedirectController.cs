using Microsoft.AspNetCore.Mvc;
using url_shortener.server.Repos;

namespace url_shortener.server.Controllers;

[ApiController]
[Route("")] // Empty route so it catches the root domain (e.g., localhost:5000/xyz123)
public class RedirectController : ControllerBase
{
    private readonly IUrlRepository _repository;

    public RedirectController(IUrlRepository repository)
    {
        _repository = repository;
    }

    [HttpGet("{shortCode}")]
    public async Task<IActionResult> RedirectToOriginal(string shortCode)
    {
        var urlItem = await _repository.GetByShortCodeAsync(shortCode);

        if (urlItem is null)
        {
            return NotFound("Short link not found.");
        }

        // Add 1 to the click counter in the database
        await _repository.IncrementClickAsync(shortCode);

        // Redirect the user to the actual website
        return Redirect(urlItem.OriginalUrl);
    }
}