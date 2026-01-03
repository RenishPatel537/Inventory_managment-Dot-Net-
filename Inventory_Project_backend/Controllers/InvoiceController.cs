using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InvoiceController : ControllerBase
    {
        [HttpGet("download/{fileName}")]
        public IActionResult DownloadInvoice(string fileName)
        {
            if (string.IsNullOrWhiteSpace(fileName))
                return BadRequest("Filename is required.");

            string filePath = Path.Combine(Directory.GetCurrentDirectory(), "Invoices", fileName);

            if (!System.IO.File.Exists(filePath))
                return NotFound("Invoice not found");

            var fileBytes = System.IO.File.ReadAllBytes(filePath);
            return File(fileBytes, "application/pdf", fileName);
        }

    }
}
