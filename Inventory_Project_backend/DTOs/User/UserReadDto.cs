namespace Inventory_Project.DTOs.User
{
    public class UserReadDto
    {

        public int UserId { get; set; }

        public string UserName { get; set; } = null!;

        public string Email { get; set; } = null!;

        public string UserRole { get; set; } = null!;

        public DateTime? CreatedDate { get; set; }

        public DateTime ModifiedDate { get; set; }

    }
}
