using AutoMapper;
using Inventory_Project.DTOs.Product;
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
    public class ProductController : ControllerBase
    {

        private readonly InventoryContext _context;
        private readonly IMapper _mapper;
        IWebHostEnvironment env;

        public ProductController(InventoryContext context, IMapper mapper, IWebHostEnvironment env)
        {
            _context = context;
            _mapper = mapper;
            this.env = env;

        }

        //GET : api/Product
        [HttpGet]
        public async Task<ActionResult<List<ProductReadDto>>> GetProducts()
        {

            var Product = await _context.Products.ToListAsync();

            var ProductDtos = _mapper.Map<List<ProductReadDto>>(Product);

            return Ok(ProductDtos);

        }


        //GET : api/Product/2
        [HttpGet("{id}")]
        public async Task<ActionResult<List<ProductReadDto>>> GetProduct(int id)
        {

            var product = await _context.Products.FindAsync(id);

            //var p = await _context.Products.Join(_context.Categories, p => p.Categoryid, c => c.Id, (p, c) => new {Name = p.Name,Img= p.Image,p.Id,p.CreatedDate,p.Currentsock,p.ModifiedDate,c.Categoryname}).FirstAsync(id);


            if (product == null)
            {
                return NotFound("nathi Db ma Product with id " + id);
            }

            var ProductDto = _mapper.Map<ProductReadDto>(product);

            return Ok(ProductDto);

        }


        //POST : api/Product
        [HttpPost]
        public async Task<ActionResult> AddProduct([FromForm] ProductCreateDto productDto)
        {
            if (productDto == null)
                return BadRequest("Invalid product data");

            // Validate and handle image
            string fileName = null;

            if (productDto.Image != null)
            {
                var ext = Path.GetExtension(productDto.Image.FileName).ToLower();
                var size = productDto.Image.Length;

                if (!(ext == ".jpg" || ext == ".jpeg" || ext == ".png"))
                    return BadRequest("Only .jpg, .jpeg, .png files are allowed.");

                if (size > 1_000_000)
                    return BadRequest("File size must be less than 1MB.");

                string folder = Path.Combine(Directory.GetCurrentDirectory(), "images");
                Directory.CreateDirectory(folder); // Ensure the folder exists

                fileName = Guid.NewGuid().ToString() + "_" + productDto.Image.FileName;
                string filePath = Path.Combine(folder, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await productDto.Image.CopyToAsync(stream);
                }
            }

            // Now map DTO to Product and include image fileName
            var product = new Product
            {
                Name = productDto.Name,
                Categoryid = productDto.CategoryId,
                Unitprice = productDto.UnitPrice,
                Currentsock = productDto.Currentsock,
                ReorderLevel = productDto.ReorderLevel,
                Image = fileName,
                Description = productDto.Description,
                Barcode = productDto.Barcode,
                CreatedDate = productDto.CreatedDate,
                ModifiedDate = productDto.ModifiedDate
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.Id }, product);
        }



        //PUT : api/Product/2
        [HttpPut("{id}")]
        public async Task<IActionResult> EditProduct(int id, [FromForm] ProductCreateDto productDto)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
                return NotFound("Tame Je Product Edit Karva Mago Che Te Nathi");

            // Update image if a new one is uploaded
            if (productDto.Image != null)
            {
                var ext = Path.GetExtension(productDto.Image.FileName);
                var size = productDto.Image.Length;

                if ((ext == ".jpg" || ext == ".jpeg" || ext == ".png") && size < 1_000_000)
                {
                    string folder = Path.Combine(Directory.GetCurrentDirectory() , "images");

                    if (!Directory.Exists(folder))
                        Directory.CreateDirectory(folder);

                    string fileName = Guid.NewGuid().ToString() + "_" + productDto.Image.FileName;
                    string filePath = Path.Combine(folder, fileName);

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await productDto.Image.CopyToAsync(stream);
                    }

                    // Optional: delete old image
                    if (!string.IsNullOrEmpty(product.Image))
                    {
                        string oldImagePath = Path.Combine(folder, product.Image);
                        if (System.IO.File.Exists(oldImagePath))
                            System.IO.File.Delete(oldImagePath);
                    }

                    product.Image = fileName; // update with new file name
                }
            }

            // Update all other fields
            product.Name = productDto.Name;
            product.Categoryid = productDto.CategoryId;
            product.Unitprice = productDto.UnitPrice;
            product.Currentsock = productDto.Currentsock;
            product.ReorderLevel = productDto.ReorderLevel;
            product.Description = productDto.Description;
            product.Barcode = productDto.Barcode;
            product.CreatedDate = productDto.CreatedDate;
            product.ModifiedDate = productDto.ModifiedDate;

            _context.Entry(product).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Products.Any(e => e.Id == id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }



        //DELETE : api/Product/2
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {

            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound("Tame Je Product Delete Karva Mago Che Te Nathi");
            }

            var pd = await _context.PurchaseDetails.Where(p=>p.Productid==id).FirstOrDefaultAsync();
            var sd = await _context.SalesDetails.Where(s => s.Productid == id).FirstOrDefaultAsync();

            if (sd != null || pd != null) {
                return Ok(new { msg = "You have reference of this in another table" });
            }



            _context.Products.Remove(product);

            await _context.SaveChangesAsync();

            return NoContent();

        }


        [HttpGet("dropdown")]
        public async Task<ActionResult> ProductDropDown()
        {
            var products = await _context.Products.Select(p => new
            {
                id = p.Id,
                Name = p.Name,
            }).ToListAsync();

            return Ok(products);
        }

        [HttpGet("ProductForCustomer")]
        public async Task<ActionResult> ProductForCutomer()
        {
            var products = await _context.Products
                                                .Join(
                                                    _context.Categories,
                                                    p => p.Categoryid,
                                                    c => c.Id,
                                                    (p, c) => new
                                                    {
                                                        p.Id,
                                                        p.Name,
                                                        p.Description,
                                                        p.Unitprice,
                                                        p.Currentsock,
                                                        p.Image,
                                                        p.Categoryid,
                                                        p.Discount,
                                                        CategoryName = c.Categoryname
                                                    }
                                                )
                                                .ToListAsync();

            return Ok(products);

        }
    }

}
