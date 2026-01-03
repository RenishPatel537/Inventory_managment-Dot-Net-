using Inventory_Project.DTOs.Purchase;

namespace Inventory_Project.DTOs.sale
{
    public class SaleCreateDto
    {

        public string? CustomerName { get; set; }

        public decimal? TotalAmount { get; set; }


        public string? Remarks { get; set; }

        public DateOnly? SalesDate { get; set; }

        public DateTime ModifiedDate { get; set; }


        //public List<SaleDetailCreateDto> SaleDetails { get; set; } = new();


    }
}
