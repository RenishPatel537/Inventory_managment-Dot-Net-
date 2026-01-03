using System.ComponentModel.DataAnnotations.Schema;
using AutoMapper;
using Inventory_Project.DTOs.Bill;
using Inventory_Project.DTOs.Product;
using Inventory_Project.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Text;
using Azure.Core;
using Inventory_Project.PublicClasses;


namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BillController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly IMapper _mapper;
        public BillController(InventoryContext context,IMapper mapper) {
            _context = context;
            _mapper = mapper;
        }

        [HttpPost]
        public async Task<ActionResult> AddBill(BillCreateDto billDto)
        {

            Sale sale = new Sale()
            {
                CustomerName = billDto.CustomerName,
                TotalAmount = billDto.TotalAmount,
                Remarks = billDto.Remarks,
                UserId = billDto.UserId!=null?billDto.UserId:3,
                SalesDate = billDto.SalesDate
            };

            _context.Sales.Add(sale);
            await _context.SaveChangesAsync();

            foreach (var item in billDto.Items) { 
                item.Salesid = sale.Id;
                item.TotalPrice = item.UnitPrice*item.Quantity;
            }

            var items = _mapper.Map<List<SalesDetail>>(billDto.Items);

            await _context.SalesDetails.AddRangeAsync(items);
            await _context.SaveChangesAsync();

            billDto.BillNo = sale.Id;

            InvoiceMaker i = new InvoiceMaker(_context);
            i.GenrateInvoice(billDto);

            return Ok();
        }










        //[HttpPost]
        //public async Task<ActionResult> Invoice([FromForm] Invoice invoice)
        //{
        //    if (Invoice == null)
        //        return BadRequest("Invalid Invoice");

        //    // Validate and handle image
        //    string fileName = null;

        //    if (invoice.pdf != null)
        //    {
        //        var ext = Path.GetExtension(invoice.pdf.FileName).ToLower();
        //        var size = invoice.pdf.Length;

        //        if (!(ext == ".pdf" || ext == ".jpeg" || ext == ".png" || ext == ".jpg"))
        //            return BadRequest("Only .pdf, .jpg ,.jpeg, .png files are allowed.");

        //        if (size > 1_000_0000)
        //            return BadRequest("File size must be less than 10MB.");

        //        string folder = Path.Combine(Directory.GetCurrentDirectory(), "Invoices");
        //        Directory.CreateDirectory(folder); // Ensure the folder exists

        //        fileName = Guid.NewGuid().ToString() + "_" + invoice.pdf.FileName;
        //        string filePath = Path.Combine(folder, fileName);

        //        using (var stream = new FileStream(filePath, FileMode.Create))
        //        {
        //            await invoice.pdf.CopyToAsync(stream);
        //        }
        //    }
        //}
    }
}
