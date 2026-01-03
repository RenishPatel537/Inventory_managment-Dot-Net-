namespace Inventory_Project.DTOs.Bill
{
    public class Item
    {
        public int? Salesid { get; set; }

        public int? Productid { get; set; }

        public int? Quantity { get; set; }

        public decimal? UnitPrice { get; set; }

        public decimal? TotalPrice { get; set; }
    }
}
