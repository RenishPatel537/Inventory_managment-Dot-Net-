using FluentValidation;
using Inventory_Project.DTOs.sale;

namespace Inventory_Project.FluentValidation
{
    public class SaleDtoValidator : AbstractValidator<SaleCreateDto>
    {

        public SaleDtoValidator() {
            
            RuleFor(s => s.CustomerName).NotEmpty();
            RuleFor(s => s.TotalAmount).NotEmpty();

        
        }
    }
}
