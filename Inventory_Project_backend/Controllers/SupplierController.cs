using AutoMapper;
using Inventory_Project.DTOs.Supplier;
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
    public class SupplierController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly IMapper _mapper;

        public SupplierController(InventoryContext context, IMapper mapper)
        {

            _context = context;
            _mapper = mapper;
        }

        //GET : api/Supplier
        [HttpGet]
        public async Task<ActionResult<List<SupplierReadDto>>> GetSuppliers()
        {
            var suppliers = await _context.Suppliers.ToListAsync();

            var supplierDtos = _mapper.Map<List<SupplierReadDto>>(suppliers);

            return Ok(supplierDtos);
        }


        //GET : api/Supplier/2
        [HttpGet("{id}")]
        public async Task<ActionResult<SupplierReadDto>> GetSupplier(int id)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return NotFound();
            }

            var supplierDto = _mapper.Map<SupplierReadDto>(supplier);

            return Ok(supplierDto);

        }

        [HttpGet("dropDown")]
        public async Task<ActionResult> SupplierDropDown()
        {
            var supplier = await _context.Suppliers.Select(s => new {s.Name, s.Id}).ToListAsync();

            return Ok(supplier);

        }

        //POST : api/Supplier
        [HttpPost]
        public async Task<ActionResult> AddSupplier(SupplierCreateDto supplierDto)
        {
            var supplier = _mapper.Map<Supplier>(supplierDto);

            _context.Suppliers.Add(supplier);

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSupplier), new { id = supplier.Id }, supplierDto);
        }

        //PUT : api/Supplier/2
        [HttpPut("{id}")]
        public async Task<IActionResult> EditSupplier(int id, SupplierCreateDto supplierDto)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return BadRequest();
            }

            _mapper.Map(supplierDto, supplier);

            _context.Entry(supplier).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Suppliers.Any(e => e.Id == id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();

        }

        //DELETE : api/Supplier/2
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSupplier(int id)
        {

            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return BadRequest();
            }

            _context.Suppliers.Remove(supplier);

            await _context.SaveChangesAsync();

            return NoContent();

        }
    }
}
