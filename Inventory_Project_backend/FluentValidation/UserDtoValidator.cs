using FluentValidation;
using Inventory_Project.DTOs.User;

namespace Inventory_Project.FluentValidation
{
    public class UserDtoValidator : AbstractValidator<UserCreateDto>
    {
        public UserDtoValidator() {

            RuleFor(u => u.UserRole).NotEmpty();
            RuleFor(u => u.UserName).NotEmpty();
            RuleFor(u => u.Email).NotEmpty();
            RuleFor(u => u.PasswordHash).NotEmpty();
        }
    }
}
