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
    public class PurchaseDetailController : ControllerBase
    {


        private readonly InventoryContext _context;

        private readonly IMapper _mapper;

        public PurchaseDetailController(InventoryContext context, IMapper mapper)
        {
            _context = context;

            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<PurchaseDetailReadDto>>> GetAllPurchaseDetail()
        {
            var pd = await _context.PurchaseDetails.ToListAsync();

            var pdDto = _mapper.Map<List<PurchaseDetailReadDto>>(pd);

            return Ok(pdDto);
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<List<PurchaseDetailReadDto>>> GetByIdPurchaseDetail(int id)
        {
            var pd = await _context.PurchaseDetails.FindAsync(id);

            if (pd == null) { return NotFound(); }

            var pdDto = _mapper.Map<PurchaseDetailReadDto>(pd);

            return Ok(pdDto);
        }


        [HttpPost]
        public async Task<ActionResult> AddPurchaseDetail(PurchaseDetailCreateDto pdDto)
        {

            var pd = _mapper.Map<PurchaseDetail>(pdDto);

            _context.PurchaseDetails.Add(pd);

            //Update Purchase
            if (pd.Purchaseid != null)
            {
                var pu = await _context.Purchases.FindAsync(pd.Purchaseid);
                pu.TotalAmount = pu.TotalAmount + pd.Unitcost * pd.Quantity;
                pu.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);
                _context.Entry(pu).State = EntityState.Modified;
            }

            //Update Product
            if (pd.Purchaseid != null)
            {
                var product = await _context.Products.FindAsync(pdDto.Productid);
                product.Currentsock += pdDto.Quantity;
                product.ModifiedDate = DateTime.Now;
                _context.Entry(product).State = EntityState.Modified;
            }

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetByIdPurchaseDetail), new { id = pd.Id },_mapper.Map<PurchaseDetailReadDto>(pd));

        }


        [HttpPut("{id}")]
        public async Task<ActionResult> EditPd(int id,PurchaseDetailCreateDto pddto)
        {
            var pd = await _context.PurchaseDetails.FindAsync(id);

            decimal? oldamount = pd.Quantity*pd.Unitcost;

            int? oldpuid = pd.Purchaseid;
            int? newpuid = pddto.Purchaseid;

            if (id != pd.Id)
            {
                return BadRequest();
            }

            _mapper.Map(pddto, pd);

            _context.Entry(pd).State = EntityState.Modified;

            await _context.SaveChangesAsync();

            decimal? newamount = pd.Quantity*pd.Unitcost;

            if (pd.Purchaseid != null && (newpuid==oldpuid)) 
            {
                var pu = await _context.Purchases.FindAsync(pd.Purchaseid);

                pu.TotalAmount = pu.TotalAmount + (newamount-oldamount);
                pu.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);

                _context.Entry(pu).State = EntityState.Modified;
                await _context.SaveChangesAsync();

            }else if(pd.Purchaseid != null && newpuid!=oldpuid)
            {
                var pu1 = await _context.Purchases.FindAsync(pd.Purchaseid);
                var pu2 = await _context.Purchases.FindAsync(oldpuid);

                pu1.TotalAmount += pd.Quantity * pd.Unitcost;
                pu1.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);
                pu2.TotalAmount-=pd.Quantity*pd.Unitcost;
                pu2.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);

                _context.Entry(pu1).State = EntityState.Modified;
                _context.Entry(pu2).State = EntityState.Modified;

                await _context.SaveChangesAsync();
            }


            return NoContent();

        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePd(int id)
        {
            var pd = await _context.PurchaseDetails.FindAsync(id);

            if (pd == null) { return NotFound(); }

            if (pd.Purchaseid != null)
            {
                var pu = await _context.Purchases.FindAsync(pd.Purchaseid);
                pu.TotalAmount = pu.TotalAmount - pd.Unitcost * pd.Quantity;
                pu.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);
                _context.Entry(pu).State = EntityState.Modified;
            }

            if(pd.Productid!= null)
            {
                var product = await _context.Products.FindAsync(pd.Productid);
                if (product != null) { product.Currentsock-=pd.Quantity; }
                product.ModifiedDate = DateTime.Now;
                _context.Entry(product).State = EntityState.Modified;
            }



            _context.PurchaseDetails.Remove(pd);

            await _context.SaveChangesAsync();


            return NoContent();

        }


        //For Test
        [HttpPost("test")]
        public async Task<ActionResult> TestAddPurchaseDetail(PurchaseDetailCreateDto pdDto)
        {
            try
            {
                var pd = _mapper.Map<PurchaseDetail>(pdDto);

                _context.PurchaseDetails.Add(pd);

                //Update Purchase
                if (pd.Purchaseid != null)
                {
                    var pu = await _context.Purchases.FindAsync(pd.Purchaseid);
                    pu.TotalAmount = pu.TotalAmount + pd.Unitcost * pd.Quantity;
                    pu.ModifiedDate = DateOnly.FromDateTime(DateTime.Now);
                    _context.Entry(pu).State = EntityState.Modified;
                }

                await _context.SaveChangesAsync();

                return CreatedAtAction(nameof(GetByIdPurchaseDetail), new { id = pd.Id }, _mapper.Map<PurchaseDetailReadDto>(pd));
            }
            catch (Exception ex) { 
                Console.WriteLine(ex.ToString());
                return BadRequest();
            }

        }
    }
}
