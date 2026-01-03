namespace Inventory_Project.DTOs.Bill
{
    public class BillCreateDto
    {
        public int BillNo { get; set; } = 123;
        public DateOnly? SalesDate { get; set; } = new DateOnly();

        public decimal? TotalAmount { get; set; }

        public string? CustomerName { get; set; }

        public string? Remarks { get; set; }

        public int? UserId { get; set; }

        public DateTime ModifiedDate { get; set; } = DateTime.Now;

        public List<Item> Items { get; set; }
    }
}
