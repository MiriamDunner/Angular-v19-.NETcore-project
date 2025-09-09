
using Apartment;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


    [Route("api/[controller]")]
    [ApiController]
    public class ApartmentController : ControllerBase
{
    private readonly IApartmentService _service;

    public ApartmentController(IApartmentService service)
    {
        _service = service;
    }

    [HttpGet("average-prices/{yearsBack}")]
    [AllowAnonymous]
    public async Task<ActionResult> GetAveragePrices(int yearsBack)
    {
        var result = await _service.GetAveragePricesLastYearsAsync(yearsBack);
        return Ok(result);
    }
}



