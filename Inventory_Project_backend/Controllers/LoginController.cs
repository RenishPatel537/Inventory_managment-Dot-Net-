using Inventory_Project.DTOs.Login;
using Inventory_Project.Models;
using Inventory_Project.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly TokenService _tokenService;

        public LoginController(InventoryContext context,TokenService tokenservice) {
            _context = context;
            _tokenService = tokenservice;
        }

        [HttpPost]
        public async Task<ActionResult> Login(LoginDto userDto)
        {
            var user = await _context.Users.Where(u => (u.UserName==userDto.UserName && u.PasswordHash==userDto.PasswordHash)).FirstOrDefaultAsync();


            if (user == null) {
                return Unauthorized("Invalid Credential");
            }

            var token = _tokenService.GenerateToken(user.UserName,user.UserRole,user.UserId);
            return Ok(new { token=token,role=user.UserRole });
        }

        //[HttpPost("Register")]
        //public async Task<ActionResult> Login(RegisterDto userDto)
        //{
        //    var user = new User { CreatedDate = DateTime.UtcNow,ModifiedDate=DateTime.Now,UserName=userDto.UserName,UserRole="Customer",Email=userDto.Email,PasswordHash=userDto.PasswordHash};

        //    _context.Users.Add(user);
        //    await _context.SaveChangesAsync();

        //    var token = _tokenService.GenerateToken(userDto.UserName,user.UserRole);
        //    return Ok(new { token = token, role = user.UserRole });
        //}


        [HttpPost("register")]
        public async Task<IActionResult> RegisterCustomer([FromBody] RegisterDto dto)
        {
            if (dto == null) return BadRequest("Invalid data");

            // Step 1: Add customer
            var customer = new Customer
            {
                FullName = dto.UserName,
                Email = dto.Email,
                Phone = dto.Phone,
                Address = dto.Address,
                CreatedDate = DateTime.UtcNow
            };

            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();

            // Step 2: Add user login linked to this customer
            var user = new User
            {
                UserName = dto.UserName,
                PasswordHash = dto.Password, // hashing for security
                UserRole = "Customer"
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Registered successfully", customerId = customer.CustomerId });
        }




    }
}
