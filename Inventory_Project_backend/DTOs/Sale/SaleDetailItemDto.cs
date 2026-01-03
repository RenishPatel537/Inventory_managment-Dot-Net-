namespace Inventory_Project.DTOs.Sale
{
    public class SaleDetailItemDto
    {
        public int Id { get; set; }

        //public int? Salesid { get; set; }

        public String? ProductName { get; set; }

        public int? Quantity { get; set; }

        public decimal? UnitPrice { get; set; }

        public decimal? TotalPrice { get; set; }
    }
}
