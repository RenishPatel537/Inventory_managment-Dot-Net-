using FluentValidation;
using Inventory_Project.DTOs.Supplier;

namespace Inventory_Project.FluentValidation
{
    public class SupplierDtoValidator : AbstractValidator<SupplierCreateDto>
    {

        public SupplierDtoValidator() { 
        
            RuleFor(s => s.Name).NotEmpty();
            RuleFor(s => s.Email).NotEmpty();
            RuleFor(s => s.Address).NotEmpty();
            RuleFor(s => s.Phone).NotEmpty();



        }
    }
}
