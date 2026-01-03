namespace Inventory_Project.DTOs.Dashboard
{
    public class LowStock
    {
        public int Id { get; set; }
        public string Image {  get; set; }

        public string Name { get; set; }

        public int categoryid { get; set; }

        public string categoryname { get; set; }

        public int? Currentsock { get; set; }

        public int ReorderLevel { get; set; }
    }
}
