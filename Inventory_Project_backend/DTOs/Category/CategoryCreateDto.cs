namespace Inventory_Project.DTOs.Category
{
    public class CategoryCreateDto
    {
        public string CategoryName { get; set; } = null!;

        public DateTime CreatedDate { get; set; }

        public DateTime ModifiedDate { get; set; }
    }
}
