using Inventory_Project.DTOs.Purchase;
using Inventory_Project.DTOs.Sale;

namespace Inventory_Project.DTOs.sale
{
    public class SaleReadDto
    {
        public int Id { get; set; }

        public DateOnly? SalesDate { get; set; }

        public decimal? TotalAmount { get; set; }

        public string? CustomerName { get; set; }

        public string? Remarks { get; set; }

        public int? UserId { get; set; }

        public DateTime ModifiedDate { get; set; }

        //public List<SaleDetailReadDto> SaleDetails { get; set; } = new();

    }
}
