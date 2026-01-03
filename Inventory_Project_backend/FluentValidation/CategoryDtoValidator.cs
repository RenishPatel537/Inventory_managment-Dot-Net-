using FluentValidation;
using Inventory_Project.DTOs.Category;

namespace Inventory_Project.FluentValidation
{
    public class CategoryDtoValidator : AbstractValidator<CategoryCreateDto>
    {
        public CategoryDtoValidator() {
            
            RuleFor(c => c.CategoryName).NotEmpty().WithMessage("Category name is required");
                    
        }
    }
}
