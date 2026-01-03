namespace Inventory_Project.DTOs.sale
{
    public class SaleDetailCreateDto
    {
        public int? Productid { get; set; }

        public int? Quantity { get; set; }

        public decimal? UnitPrice { get; set; }
    }
}
