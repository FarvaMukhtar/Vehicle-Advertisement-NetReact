namespace RealEstateUI.Server.Models;

public class EnquiryResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public string? Reference { get; set; }
}
