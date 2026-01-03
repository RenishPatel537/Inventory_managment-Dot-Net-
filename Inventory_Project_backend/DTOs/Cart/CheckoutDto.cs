namespace Inventory_Project.DTOs.Cart
{
    public class CheckoutDto
    {
        public int CustomerId { get; set; }
        public List<CartItemDto> Items { get; set; }
        public string Remarks { get; set; }
    }
}
