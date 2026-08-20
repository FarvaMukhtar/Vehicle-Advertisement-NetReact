using System.ComponentModel.DataAnnotations;

namespace RealEstateUI.Server.Models;

public class EnquiryRequest
{
    [Required, MinLength(2), MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(180)]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(7), MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [Required, MaxLength(40)]
    public string UnitType { get; set; } = "2BR";

    [MaxLength(1000)]
    public string? Message { get; set; }
}
