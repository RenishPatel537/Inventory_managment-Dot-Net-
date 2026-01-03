namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseInfoDto
    {
        public DateOnly? PurchaseDate { get; set; }
        public string SupplierName { get; set; }
        public decimal? TotalAmount { get; set; }
        public string? Remarks { get; set; }
        public DateOnly? ModifiedDate { get; set; }
        public List<PurchaseDetailItemDto> PurchaseDetails { get; set; }
    }
}
