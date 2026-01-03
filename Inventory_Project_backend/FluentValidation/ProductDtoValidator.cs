using FluentValidation;
using Inventory_Project.DTOs.Product;

namespace Inventory_Project.FluentValidation
{
    public class ProductDtoValidator : AbstractValidator<ProductCreateDto>
    {
        public ProductDtoValidator() { 
            RuleFor(p => p.Name).NotEmpty();
            //RuleFor(p => p.Description).NotEmpty();
            RuleFor(p => p.CategoryId).NotEmpty();
            RuleFor(p => p.Currentsock).NotEmpty();
            RuleFor(p => p.Barcode).NotEmpty();
            RuleFor(p => p.UnitPrice).NotEmpty();
            RuleFor(p => p.ReorderLevel).NotEmpty();

            //RuleFor(p => p.Name).Matches(@"^").WithMessage("bjdbsbvuoerwb");
        }

    }
}
