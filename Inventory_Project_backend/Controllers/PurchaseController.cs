using AutoMapper;
using Inventory_Project.DTOs.Purchase;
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
    public class PurchaseController : ControllerBase
    {

        private readonly InventoryContext _context;

        private readonly IMapper _mapper;

        public PurchaseController(InventoryContext context, IMapper mapper)
        {
            _context = context;

            _mapper = mapper;
        }


        [HttpGet]
        public async Task<ActionResult<List<PurchaseReadDto>>> GetAllPurchase()
        {

            var purchase = await _context.Purchases.Join(
                                                        _context.Suppliers,
                                                         p=>p.Supplierid,
                                                         s=>s.Id,
                                                         (p, s) => new PurchaseReadDto {Id = p.Id,SupplierName=s.Name,PurchaseDate=p.PurchaseDate,TotalAmount=p.TotalAmount}                            
                                                        ).ToListAsync();

            //var purchaseDtos = _mapper.Map<List<PurchaseReadDto>>(purchase);

            return Ok(purchase);
        }



        [HttpGet("{id}")]
        public async Task<ActionResult<PurchaseReadDto>> GetPurchaseById(int id)
        {

            //aya findAsync(id) kam nai kare kem ke te include() vara ma kam no kare 
            //te khali local context ma j kam kare matra ek table hoy tyare. te full linq query build no kari sake
            var purchase = await _context.Purchases.Join(
                                                        _context.Suppliers,
                                                         p => p.Supplierid,
                                                         s => s.Id,
                                                         (p, s) => new PurchaseReadDto { Id = p.Id, SupplierName = s.Name, PurchaseDate = p.PurchaseDate, TotalAmount = p.TotalAmount,ModifiedDate=p.ModifiedDate,Remarks=p.Remarks }
                                                        ).FirstOrDefaultAsync(p=>p.Id==id);

            if (purchase == null)
            {
                return NotFound();
            }

            //var purchaseDto = _mapper.Map<PurchaseReadDto>(purchase);

            return Ok(purchase);
        }


        [HttpGet("purchaseinfo/{id}")]
        public async Task<ActionResult<PurchaseInfoDto>> PurchaseInfo(int id)
        {
            var purchase = await _context.Purchases
                .Where(p => p.Id == id)
                .Join(_context.Suppliers,
                      p => p.Supplierid,
                      s => s.Id,
                      (p, s) => new { p, SupplierName = s.Name })
                .FirstOrDefaultAsync();

            if (purchase == null)
                return NotFound();

            var purchaseDetails = await _context.PurchaseDetails
                .Where(d => d.Purchaseid == id)
                .Join(_context.Products,
                      d => d.Productid,
                      pr => pr.Id,
                      (d, pr) => new PurchaseDetailItemDto
                      {
                          Id = d.Id,
                          product = pr.Name,
                          Quantity = d.Quantity,
                          UnitCost = d.Unitcost,
                      })
                .ToListAsync();

            var dto = new PurchaseInfoDto
            {
                PurchaseDate = purchase.p.PurchaseDate,
                SupplierName = purchase.SupplierName,
                TotalAmount = purchase.p.TotalAmount,
                Remarks = purchase.p.Remarks,
                ModifiedDate = purchase.p.ModifiedDate,
                PurchaseDetails = purchaseDetails
            };

            return Ok(dto);
        }


        [HttpPost]
        public async Task<ActionResult> AddPurchase(PurchaseCreateDto purchaseDto)
        {

            var purchase = _mapper.Map<Purchase>(purchaseDto);

            _context.Purchases.Add(purchase);

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPurchaseById), new { id = purchase.Id }, purchase);



            //[HttpPost]
            //public async Task<ActionResult<PurchaseReadDto>> Add(PurchaseCreateDto purchaseDto)
            //{
            //    var purchase = new Purchase
            //    {
            //        Supplierid = purchaseDto.Supplierid,
            //        PurchaseDate = DateOnly.FromDateTime(DateTime.Now),
            //        Remarks = purchaseDto.Remarks,
            //        UserId = 3
            //    };

            //    purchase.TotalAmount = purchaseDto.PurchaseDetails.Sum(d => d.Quantity * d.Unitcost);

            //    _context.Purchases.Add(purchase);

            //    foreach (var d in purchaseDto.PurchaseDetails)
            //    {
            //        var detail = new PurchaseDetail
            //        {
            //            Productid = d.Productid,
            //            Supplierid = d.Supplierid,
            //            Quantity = d.Quantity,
            //            Unitcost = d.Unitcost,
            //            Purchasedate = DateOnly.FromDateTime(DateTime.Now),
            //            Purchase = purchase
            //        };

            //        _context.PurchaseDetails.Add(detail);

            //        var product = await _context.Products.FindAsync(d.Productid);
            //        if (product != null)
            //        {
            //            product.Currentsock += d.Quantity;
            //        }
            //    }

            //    await _context.SaveChangesAsync();

            //    var result = _mapper.Map<PurchaseReadDto>(purchase);
            //    return Ok(result);
            //}
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> EditPurchase(int id,PurchaseCreateDto purchaseDto)
        {
            var purchase = await _context.Purchases.FindAsync(id);

            if(purchase.Id != id)
            {
                return BadRequest();
            }

            purchase.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);

            _mapper.Map(purchaseDto, purchase);

            _context.Entry(purchase).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();

        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeletePurchase(int id)
        {

            var purchase = await _context.Purchases.FindAsync(id);
            if(purchase == null) { 
                return NotFound(); 
            }

            var purchaseDetail = _context.PurchaseDetails.FirstOrDefaultAsync(p => p.Purchaseid==id);

            if(purchaseDetail != null)
            {
                return Ok(new { msg = "You have reference of this purchase in purchaseDetail table" });
            }

            _context.Purchases.Remove(purchase);
            await _context.SaveChangesAsync();

            return Ok("Purchase Delete");
        }

        [HttpDelete("deleteExtraPurchase/{id}")]
        public async Task<ActionResult> DeleteExtraPurchase(int id)
        {
            var purchase = await _context.Purchases.FindAsync(id);

            if (purchase == null)
            {
                return NotFound();
            }

            var  pd = await _context.PurchaseDetails.Where(p => p.Purchaseid==id).ToListAsync();

            _context.PurchaseDetails.RemoveRange(pd);
            _context.Purchases.Remove(purchase);

            await _context.SaveChangesAsync();

            return NoContent();

        }



    }
}
