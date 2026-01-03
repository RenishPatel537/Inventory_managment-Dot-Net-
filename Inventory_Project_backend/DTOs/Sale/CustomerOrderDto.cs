namespace Inventory_Project.DTOs.Sale
{
    public class CustomerOrderDto
    {
        public int Id { get; set; }

        public DateOnly? SalesDate { get; set; }

        public decimal? TotalAmount { get; set; }

        public string? CustomerName { get; set; }

        public string? Remarks { get; set; }

        public int? UserId { get; set; }

        public DateTime ModifiedDate { get; set; }

        public string? PaymentMethod { get; set; }

        public string? PaymentStatus { get; set; }

        public decimal? PaidAmount { get; set; }

        public decimal? DueAmount { get; set; }

        public List<SaleDetailItemDto> SaleDetails { get; set; } = new();
    }
}
