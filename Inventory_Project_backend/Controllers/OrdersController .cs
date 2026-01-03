using Inventory_Project.DTOs.Cart;
using Inventory_Project.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Inventory_Project.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly InventoryContext _context;

        public OrdersController(InventoryContext context)
        {
            _context = context;
        }

        // Checkout - Save Order + OrderDetails
        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout([FromBody] CheckoutDto checkout)
        {
            if (checkout.Items == null || !checkout.Items.Any())
                return BadRequest("Cart is empty");

            // Create order
            var order = new Order
            {
                CustomerId = checkout.CustomerId,
                OrderDate = DateTime.Now,
                TotalAmount = checkout.Items.Sum(c => c.UnitPrice * c.Quantity),
                Status = "Pending",
                Remarks = checkout.Remarks
            };

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            // Create order details
            foreach (var item in checkout.Items)
            {
                var orderDetail = new OrderDetail
                {
                    OrderId = order.OrderId,
                    ProductId = item.ProductId,
                    Quantity = item.Quantity,
                    UnitPrice = item.UnitPrice,
                    SubTotal = item.Quantity * item.UnitPrice
                };
                _context.OrderDetails.Add(orderDetail);
            }

            await _context.SaveChangesAsync();

            return Ok(new { Message = "Order placed successfully", OrderId = order.OrderId });
        }

        // Cancel Order
        [HttpPut("cancel/{orderId}")]
        public async Task<IActionResult> CancelOrder(int orderId)
        {
            var order = await _context.Orders.FindAsync(orderId);
            if (order == null) return NotFound("Order not found");

            if (order.Status == "Cancelled")
                return BadRequest("Order is already cancelled");

            order.Status = "Cancelled";
            await _context.SaveChangesAsync();

            return Ok("Order cancelled successfully");
        }

        // Get All Orders
        [HttpGet]
        public async Task<IActionResult> GetOrders()
        {
            var orders = await _context.Orders
                .Include(o => o.Customer) // join customer info
                .Select(o => new
                {
                    o.OrderId,
                    o.Customer.FullName,
                    o.OrderDate,
                    o.TotalAmount,
                    o.Status,
                    o.Remarks
                })
                .ToListAsync();

            return Ok(orders);
        }


        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetOrderDetails(int orderId)
        {
            var order = await _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails)
                .ThenInclude(d => d.Product) // if you have Products table
                .FirstOrDefaultAsync(o => o.OrderId == orderId);

            if (order == null) return NotFound("Order not found");

            return Ok(new
            {
                order.OrderId,
                order.Customer.FullName,
                order.OrderDate,
                order.TotalAmount,
                order.Status,
                order.Remarks,
                Items = order.OrderDetails.Select(d => new
                {
                    d.ProductId,
                    ProductName = d.Product != null ? d.Product.Name : "N/A",
                    d.Quantity,
                    d.UnitPrice,
                    d.SubTotal
                })
            });
        }

        [HttpGet("customer/{customerId}")]
        public async Task<IActionResult> GetCustomerOrders(int customerId)
        {
            var orders = await _context.Orders
                .Where(o => o.CustomerId == customerId)
                .Include(o => o.OrderDetails)
                .ThenInclude(d => d.Product) // if you have a Products table
                .Select(o => new
                {
                    o.OrderId,
                    o.OrderDate,
                    o.TotalAmount,
                    o.Status,
                    o.Remarks,
                    Items = o.OrderDetails.Select(d => new
                    {
                        d.ProductId,
                        ProductName = d.Product != null ? d.Product.Name : "N/A",
                        d.Quantity,
                        d.UnitPrice,
                        d.SubTotal
                    }).ToList()
                })
                .ToListAsync();

            if (!orders.Any())
                return NotFound("No orders found for this customer");

            return Ok(orders);
        }

    }

}
