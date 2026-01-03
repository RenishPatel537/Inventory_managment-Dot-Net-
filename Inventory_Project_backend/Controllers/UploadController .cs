using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Inventory_Project.PublicClasses;


namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UploadController : ControllerBase
    {

        [HttpGet]
        public string GetDirectory() {
            var directory = Directory.GetCurrentDirectory();
            return Path.Combine(directory,"Uploads");
        }

        [HttpPost]
        public IActionResult UploadFile(IFormFile file)
        {
            return Ok(new UploadHandler().Upload(file));
        }
    }
}
