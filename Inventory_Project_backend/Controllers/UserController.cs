using AutoMapper;
using Inventory_Project.DTOs.User;
using Inventory_Project.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly IMapper _mapper;

        public UserController(InventoryContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }


        [HttpGet]
        public async Task<ActionResult<List<UserReadDto>>> GetUsers()
        {
            var users = await _context.Users.ToListAsync();
            var result = _mapper.Map<List<UserReadDto>>(users);

            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<UserReadDto>> GetUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            var result = _mapper.Map<UserReadDto>(user);
            return Ok(result);
        }


        [HttpPost]
        public async Task<ActionResult<UserReadDto>> CreateUser(UserCreateDto userDto)
        {
            var user = _mapper.Map<User>(userDto);

            // Hash the plain password before storing
            //user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(userDto.Password);

            //user.CreatedDate = DateTime.UtcNow;

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var result = _mapper.Map<UserReadDto>(user);

            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<UserReadDto>> UpdateUser(int id, UserCreateDto userDto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            // Update fields
            user.UserName = userDto.UserName;
            user.Email = userDto.Email;
            user.UserRole = userDto.UserRole;

            // If password is provided, re-hash
            //if (!string.IsNullOrWhiteSpace(userDto.Password))
            //{
            //    user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(userDto.Password);
            //}

            await _context.SaveChangesAsync();

            var result = _mapper.Map<UserReadDto>(user);
            return Ok(result);
        }

        // DELETE: api/User/{id}
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }


    }
}
