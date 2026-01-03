//using Inventory_Project.DTOs.User;
//using Inventory_Project.Services;
//using Microsoft.AspNetCore.Http;
//using Microsoft.AspNetCore.Mvc;

//namespace Inventory_Project.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class AuthController : ControllerBase
//    {
//        private readonly TokenService _tokenService;

//        public AuthController(TokenService tokenService)
//        {
//            _tokenService = tokenService;
//        }

//        [HttpPost("login")]
//        public IActionResult Login([FromBody] UserCreateDto user)
//        {
//            // In a real app, validate against DB
//            if (user.UserName == "admin")
//            {
//                var token = _tokenService.GenerateToken(user.UserName);
//                return Ok(new { token });
//            }

//            return Unauthorized("Invalid credentials");
//        }
//    }
//}
