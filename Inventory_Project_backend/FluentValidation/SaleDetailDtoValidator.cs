using FluentValidation;
using Inventory_Project.DTOs.sale;

namespace Inventory_Project.FluentValidation
{
    public class SaleDetailDtoValidator : AbstractValidator<SaleDetailCreateDto>
    {
        public SaleDetailDtoValidator() { 
        
            RuleFor(sd => sd.Productid).NotEmpty();
            RuleFor(sd => sd.UnitPrice).NotEmpty();
            RuleFor(sd => sd.Quantity).NotEmpty();
        }
    }
}
