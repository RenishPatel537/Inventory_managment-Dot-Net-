using AutoMapper;
using Inventory_Project.DTOs.sale;
using Inventory_Project.DTOs.Sale;
using Inventory_Project.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    //[Authorize(Roles = "Admin")]
    public class SaleController : ControllerBase
    {

        private readonly InventoryContext _context;

        private readonly IMapper _mapper;


        public SaleController(InventoryContext context, IMapper mapper)
        {

            _context = context;
            _mapper = mapper;
        }

        [HttpGet("Getcount")]
        public async Task<ActionResult> GetCount() {
             //count = 0;
           int count = _context.Sales.Count();
            var res = new {
                SaleCount = count
            };

            return Ok(res);
        }
            
        [HttpGet]
        public async Task<ActionResult<List<SaleReadDto>>> GetAllSale()
        {

            var sale = await _context.Sales.ToListAsync();

            var saleDto = _mapper.Map<List<SaleReadDto>>(sale);

            return Ok(saleDto);

        }

        [HttpGet("GetSaleId")]
        public async Task<ActionResult<List<SaleReadDto>>> GetAllSaleId()
        {

            var sale = await _context.Sales.Select(s => s.Id).ToListAsync();

            return Ok(sale);

        }


        [HttpGet("Page/{n}/{size?}")]
        public async Task<ActionResult<List<SaleReadDto>>> GetSaleByPage(int n,int size=5)
        {
            int takesize = 5;
            int skipsize = (n-1)*size;
            var sale = await _context.Sales.Skip(skipsize).Take(size).ToListAsync();

            var saleDto = _mapper.Map<List<SaleReadDto>>(sale);

            return Ok(saleDto);

        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SaleReadDto>> GetSaleById(int id)
        {
            var sale = await _context.Sales.FindAsync(id);

            if (sale == null) {
                return NotFound();  
                            
            }

            var saleDto = _mapper.Map<SaleReadDto>(sale);
            
            return Ok(saleDto);
        }


        [HttpGet("salinfo/{id}")]
        public async Task<ActionResult<SaleInfoDto>> SaleInfo(int id)
        {
            var sale = await _context.Sales.FindAsync(id);

            if (sale == null) { return NotFound(); }

            var saledetail = await _context.SalesDetails
                             .Where(sd => sd.Salesid == sale.Id)
                             .Join(_context.Products,
                              sd => sd.Productid,
                              p => p.Id,
                              (sd, p) => new SaleDetailItemDto
                              {
                                  Id = sd.Id,
                                  ProductName = p.Name,
                                  Quantity = sd.Quantity,
                                  UnitPrice = sd.UnitPrice,
                                  TotalPrice = sd.TotalPrice,
                              }).ToListAsync();

            var dto = new SaleInfoDto
            {
                SalesDate = sale.SalesDate,
                TotalAmount = sale.TotalAmount,
                CustomerName = sale.CustomerName,
                Remarks = sale.Remarks,
                ModifiedDate = sale.ModifiedDate,
                SaleDetails = saledetail,
            };

            return Ok(dto);

        }


        [HttpPost]
        public async Task<ActionResult> AddSale(SaleCreateDto SaleDto)
        {
            var sale = _mapper.Map<Sale>(SaleDto);

            _context.Sales.Add(sale);

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSaleById), new { id = sale.Id }, sale);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> EditSale(int id,SaleCreateDto saleDto)
        {
            try
            {
                var sale = await _context.Sales.FindAsync(id);

                if (sale == null)
                {
                    return BadRequest();
                }

                _mapper.Map(saleDto, sale);
                sale.ModifiedDate  = DateTime.Now;

                _context.Entry(sale).State = EntityState.Modified;

                await _context.SaveChangesAsync();

                return NoContent();
            }
            catch (Exception ex) { 
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteSale(int id)
        {
            var sale = await _context.Sales.FindAsync(id);

            if(sale == null)
            {
                return BadRequest();
            }

            var sd = await _context.SalesDetails.Where(s => s.Salesid == id).ToListAsync();

            _context.SalesDetails.RemoveRange(sd);

            _context.Sales.Remove(sale);

            await _context.SaveChangesAsync();

            return NoContent();
        }


        [HttpGet("customer/{customerId}/orders")]
        public async Task<ActionResult<List<CustomerOrderDto>>> GetCustomerOrders(int customerId)
        {
            if (_context.Sales == null)
            {
                return NotFound("Sales data not found.");
            }

            // Fetch sales and related sale details for the specified customer ID.
            // Eager loading (`.Include()`) is used to get the sale details in a single query.
            var sales = await _context.Sales
                .Include(s => s.SalesDetails) // Assuming a navigation property named SaleDetails
                .Where(s => s.UserId == customerId) // Assuming a CustomerId field on the Sale model
                .ToListAsync();

            if (sales == null || !sales.Any())
            {
                return NotFound("No orders found for this customer.");
            }

            // Map the database entities to your DTOs.
            var customerOrders = sales.Select(s => new CustomerOrderDto
            {
                Id = s.Id,
                SalesDate = s.SalesDate, // Assuming SalesDate is DateTime in the model
                TotalAmount = s.TotalAmount,
                CustomerName = _context.Users.FirstOrDefault(c => c.UserId == customerId)?.UserName,
                Remarks = s.Remarks,
                UserId = s.UserId,
                ModifiedDate = s.ModifiedDate,
                PaymentMethod = s.PaymentMethod,
                PaymentStatus = s.PaymentStatus,
                PaidAmount = s.PaidAmount,
                DueAmount = s.DueAmount,
                SaleDetails = s.SalesDetails.Select(sd => new SaleDetailItemDto
                {
                    Id = sd.Id,
                    ProductName =  _context.Products.FirstOrDefault(p=>p.Id== sd.Productid)?.Name,
                    Quantity = sd.Quantity,
                    UnitPrice = sd.UnitPrice,
                    TotalPrice = sd.TotalPrice
                }).ToList()
            }).ToList();

            return Ok(customerOrders);
        }
    }
}
