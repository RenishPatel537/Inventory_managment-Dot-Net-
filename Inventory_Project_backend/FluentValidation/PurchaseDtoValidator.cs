using FluentValidation;
using Inventory_Project.DTOs.Purchase;

namespace Inventory_Project.FluentValidation
{
    public class PurchaseDtoValidator : AbstractValidator<PurchaseCreateDto>
    {
        public PurchaseDtoValidator() { 
            RuleFor(p => p.Supplierid).NotEmpty();
            RuleFor(p => p.TotalAmount).NotEmpty();


        
        }
    }
}
