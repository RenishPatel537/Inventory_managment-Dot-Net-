namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseReadDto
    {
        public int Id { get; set; }
        public String? SupplierName { get; set; }
        public DateOnly? PurchaseDate { get; set; }

        public DateOnly? ModifiedDate { get; set; }

        public decimal? TotalAmount { get; set; }

        public string? Remarks { get; set; }
        //public List<PurchaseDetailReadDto> PurchaseDetails { get; set; } = new();
    }
}
