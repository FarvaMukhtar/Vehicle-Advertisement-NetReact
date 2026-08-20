namespace RealEstateUI.Server.Models;

public class AvailabilityStatus
{
    public string Status { get; set; } = "limited";
    public string Label { get; set; } = string.Empty;
    public int ResidencesRemaining { get; set; }
    public int TotalResidences { get; set; }
    public IReadOnlyList<UnitAvailability> Units { get; set; } = Array.Empty<UnitAvailability>();
}

public class UnitAvailability
{
    public string UnitType { get; set; } = string.Empty;
    public int Available { get; set; }
    public string PriceFrom { get; set; } = string.Empty;
}
