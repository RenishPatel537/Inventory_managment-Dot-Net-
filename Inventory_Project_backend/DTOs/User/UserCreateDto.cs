namespace Inventory_Project.DTOs.User
{
    public class UserCreateDto
    {

        public string UserName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!; // plain password input
        public string UserRole { get; set; } = null!;

        public DateTime? CreatedDate { get; set; }

        public DateTime ModifiedDate { get; set; }


    }
}
