namespace Inventory_Project.DTOs.Product
{
    public class ProductReadDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public int CategoryId { get; set; }
        public decimal UnitPrice { get; set; }
        public int? Currentsock { get; set; }
        public int ReorderLevel { get; set; }
        public string Barcode { get; set; } = null!;
        public string Image { get; set; } = null!;
        public string? Description { get; set; }

        public DateTime CreatedDate { get; set; }

        public DateTime ModifiedDate { get; set; }
    }
}
