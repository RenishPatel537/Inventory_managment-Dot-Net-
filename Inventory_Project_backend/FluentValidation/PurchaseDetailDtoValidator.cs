using FluentValidation;
using Inventory_Project.DTOs.Purchase;

namespace Inventory_Project.FluentValidation
{
    public class PurchaseDetailDtoValidator : AbstractValidator<PurchaseDetailCreateDto>
    {
        public PurchaseDetailDtoValidator() { 
            RuleFor(pd => pd.Purchasedate).NotEmpty();
            RuleFor(pd => pd.Purchaseid).NotEmpty();
            RuleFor(pd => pd.Productid).NotEmpty();
            RuleFor(pd => pd.Supplierid).NotEmpty();
            RuleFor(pd => pd.Quantity).NotEmpty();
            RuleFor(pd => pd.Unitcost).NotEmpty();

        }
    }
}
