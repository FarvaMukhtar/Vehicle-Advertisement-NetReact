using Microsoft.AspNetCore.Mvc;
using RealEstateUI.Server.Models;

namespace RealEstateUI.Server.Controllers;

[ApiController]
[Route("api")]
public class EnquiryController : ControllerBase
{
    private static readonly object Gate = new();
    private static readonly List<EnquiryRequest> Enquiries = new();
    private static int _remaining = 11;

    private readonly ILogger<EnquiryController> _logger;

    public EnquiryController(ILogger<EnquiryController> logger)
    {
        _logger = logger;
    }

    [HttpGet("availability")]
    public ActionResult<AvailabilityStatus> GetAvailability()
    {
        lock (Gate)
        {
            return Ok(BuildAvailability());
        }
    }

    [HttpPost("enquiry")]
    public ActionResult<EnquiryResponse> PostEnquiry([FromBody] EnquiryRequest request)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(new EnquiryResponse
            {
                Success = false,
                Message = "Please check your details and try again.",
            });
        }

        var allowedUnits = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "1BR", "2BR", "3BR", "Penthouse",
        };

        if (!allowedUnits.Contains(request.UnitType))
        {
            return BadRequest(new EnquiryResponse
            {
                Success = false,
                Message = "Please select a valid residence type.",
            });
        }

        string reference;
        lock (Gate)
        {
            Enquiries.Add(new EnquiryRequest
            {
                Name = request.Name.Trim(),
                Email = request.Email.Trim(),
                Phone = request.Phone.Trim(),
                UnitType = request.UnitType.Trim(),
                Message = string.IsNullOrWhiteSpace(request.Message) ? null : request.Message.Trim(),
            });

            if (_remaining > 3)
            {
                _remaining -= 1;
            }

            reference = $"AR-{DateTime.UtcNow:yyMMdd}-{Enquiries.Count:D3}";
        }

        _logger.LogInformation(
            "Enquiry received from {Name} ({Email}) for {UnitType}. Reference {Reference}",
            request.Name,
            request.Email,
            request.UnitType,
            reference);

        return Ok(new EnquiryResponse
        {
            Success = true,
            Reference = reference,
            Message = $"Thank you. A private advisor will be in touch shortly. Reference {reference}.",
        });
    }

    private static AvailabilityStatus BuildAvailability()
    {
        var remaining = Math.Max(_remaining, 3);

        return new AvailabilityStatus
        {
            Status = remaining <= 5 ? "limited" : "available",
            Label = remaining <= 5
                ? "Limited residences currently available"
                : "Residences currently available for private viewing",
            ResidencesRemaining = remaining,
            TotalResidences = 48,
            Units =
            [
                new UnitAvailability { UnitType = "1BR", Available = Math.Max(1, remaining / 4), PriceFrom = "PKR 6.8 Cr" },
                new UnitAvailability { UnitType = "2BR", Available = Math.Max(1, remaining / 3), PriceFrom = "PKR 9.6 Cr" },
                new UnitAvailability { UnitType = "3BR", Available = Math.Max(1, remaining / 4), PriceFrom = "PKR 14.2 Cr" },
                new UnitAvailability { UnitType = "Penthouse", Available = remaining <= 4 ? 1 : 2, PriceFrom = "Price on request" },
            ],
        };
    }
}
