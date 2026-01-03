namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseCreateDto
    {
        public int Supplierid { get; set; }

        public DateOnly? PurchaseDate { get; set; } = DateOnly.FromDateTime(DateTime.Now);

        public decimal? TotalAmount { get; set; } = 0;

        public string? Remarks { get; set; }

        public DateOnly ModifiedDate { get; set; } = DateOnly.FromDateTime(DateTime.Now);

        //public List<PurchaseDetailCreateDto> PurchaseDetails { get; set; } = new();
    }

}
