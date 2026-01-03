namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseDetailReadDto
    {
        public int Id { get; set; }

        public int? Purchaseid { get; set; }

        public int? Productid { get; set; }
        public int? Supplierid { get; set; }
        public int? Quantity { get; set; }
        public decimal? Unitcost { get; set; }
    }
}
