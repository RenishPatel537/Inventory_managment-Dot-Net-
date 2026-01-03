namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseDetailItemDto
    {
        public int Id { get; set; }
        public string product { get; set; } // Product name
        public int? Quantity { get; set; }
        public decimal? UnitCost { get; set; }
    }
}
