namespace Inventory_Project.DTOs.Purchase
{
    public class PurchaseDetailCreateDto
    {
        public int? Productid { get; set; }
        public int? Supplierid { get; set; }
        public int? Purchaseid { get; set; }

        public DateOnly? Purchasedate { get; set; }

        public int? Quantity { get; set; }
        public decimal? Unitcost { get; set; }
    }

}
