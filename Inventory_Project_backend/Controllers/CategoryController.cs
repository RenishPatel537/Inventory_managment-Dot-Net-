using AutoMapper;
using Inventory_Project.DTOs.Category;
using Inventory_Project.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Inventory_Project.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class CategoryController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly IMapper _mapper;

        public CategoryController(InventoryContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET : api/Category
        [HttpGet]
        public async Task<ActionResult<List<CategoryReadDto>>> GetCategories()
        {

            var Categories = await _context.Categories.ToListAsync();

            var CategoryDtos = _mapper.Map<List<CategoryReadDto>>(Categories);

            return Ok(CategoryDtos);

        }


        //GET : api/Category/3
        [HttpGet("{id}")]
        public async Task<ActionResult<CategoryReadDto>> GetCategory(int id)
        {

            var Category = await _context.Categories.FindAsync(id);

            if (Category == null)
            {
                return NotFound("nathi db ma ");
            }

            // Convert entity ➜ DTO
            var CategoryDto = _mapper.Map<CategoryReadDto>(Category);


            return Ok(CategoryDto);

        }


        //POST : api/Category
        [HttpPost]
        public async Task<ActionResult> AddCategory(CategoryCreateDto categoryDto)
        {
            var category = _mapper.Map<Category>(categoryDto);
            _context.Categories.Add(category);

            await _context.SaveChangesAsync();


            // aa get by id vari url dese user ne ke check kari lo add thay gyu che.
            return CreatedAtAction(nameof(GetCategory), new { id = category.Id }, category);

        }


        //PUT : api/Category/3
        [HttpPut("{id}")]
        public async Task<IActionResult> EditCategory(int id, CategoryCreateDto categoryDto)
        {
            var category = await _context.Categories.FindAsync(id);


            if (id != category.Id)
            {

                return BadRequest("lsfosn");

            }

            _mapper.Map(categoryDto, category);

            _context.Entry(category).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Categories.Any(e => e.Id == id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();

        }



        //DELETE : api/Category/3
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCategory(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null)
            {

                return NotFound(new {msg="Category not found" });

            }

            var product = await _context.Products.Where(p=>p.Categoryid==id).FirstOrDefaultAsync();

            if (product != null)
            {
                var msg = new { msg = "You have reference of this in product table" };

                return Ok(new { msg = "You have reference of this in product table" });
            }


            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();

            return NoContent();
        }


        [HttpGet("dropdown")]
        public async Task<ActionResult> CategoryDropdown()
        {
            var category = await _context.Categories.Select(c => new { c.Categoryname, c.Id }).ToListAsync();

            return Ok(category);
        }



    }
}
