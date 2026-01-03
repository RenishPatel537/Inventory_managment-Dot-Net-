namespace Inventory_Project.DTOs.Sale
{
    public class SaleInfoDto
    {
        public DateOnly? SalesDate { get; set; }

        public decimal? TotalAmount { get; set; }

        public string? CustomerName { get; set; }

        public string? Remarks { get; set; }

        public DateTime ModifiedDate { get; set; }

        public List<SaleDetailItemDto> SaleDetails { get; set; } = new();

    }
}
