using AutoMapper;
using Inventory_Project.DTOs.Dashboard;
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

    public class DashboardController : ControllerBase
    {
        private readonly InventoryContext _context;
        private readonly IMapper _mapper;

        public DashboardController(InventoryContext context, IMapper mapper) { 
        
            _context = context;
            _mapper = mapper;
        }


        [HttpGet("count")]
        public async Task<ActionResult> Count()
        {
            int totalProduct = await _context.Products.CountAsync();

            int totalSupplier = await _context.Suppliers.CountAsync();

            int totalCategory = await _context.Categories.CountAsync();

            int totalPurchaseCount = await _context.Purchases.CountAsync();

            int totalSaleCount =await _context.Sales.CountAsync();

            decimal? totalPurchase = await _context.Purchases.SumAsync(p => p.TotalAmount);

            decimal? totalSale = await _context.Sales.SumAsync(s => s.TotalAmount);


            var allCounts = new { 
                TotalProduct = totalProduct,
                TotalSupplier = totalSupplier,
                TotalCategory = totalCategory,
                TotalPurchaseCount = totalPurchaseCount,
                TotalSaleCount = totalSaleCount,
                TotalPurchase = totalPurchase,
                TotalSale = totalSale,
            };
            return Ok(allCounts);
        }



        [HttpGet("LowStock")]
        public async Task<ActionResult> LowStock() {

            var lowstock = await _context.Products.Where(p => p.ReorderLevel>p.Currentsock)
                .Join(_context.Categories,p=>p.Categoryid,c=>c.Id,(p,c)=> new { p.Image, p.Name, c.Categoryname, p.Currentsock, p.ReorderLevel })
                .ToListAsync();

            //var lowstock = await _context.Products.Where(p => p.ReorderLevel > p.Currentsock).Join(_context.Categories, p => p.Categoryid, c => c.Id, (p, c) => new {p,c.Categoryname }).ToListAsync();

            //var low = _mapper.Map<List<LowStock>>(lowstock);



            return Ok(lowstock);
        }

        [HttpGet("RecentTransaction")]
        public async Task<ActionResult> RecentTransaction()
        {
            var recentPurchase = await _context.Purchases.Take(5).ToListAsync();

            var recentSale = await _context.Sales.Take(5).ToListAsync();


            var recentTransaction = new
            {
                Purchase = recentPurchase,
                Sale = recentSale,
            };

            return Ok(recentTransaction);

        }


        [HttpGet("TopSelling")]
        public async Task<ActionResult> TopSelling()
        {
            var top = await _context.SalesDetails.GroupBy(s => s.Productid)
                                               .Select(g => new
                                               {
                                                   productId = g.Key,
                                                   TotalSelledQuantity = g.Sum(s => s.Quantity)
                                               })
                                               .OrderByDescending(g => g.TotalSelledQuantity)
                                               .Take(5)
                                               .ToListAsync();

            var topsell = top.Join(
                                _context.Products,
                                t => t.productId,
                                p => p.Id,
                                (t, p) => new {
                                    p.Id,
                                    p.Name,
                                    p.Unitprice,
                                    t.TotalSelledQuantity,
                                }).ToList();

            return Ok(topsell);
        }


    }
}
