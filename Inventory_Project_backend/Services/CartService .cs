using Inventory_Project.DTOs.Cart;

namespace Inventory_Project.Services
{
    public interface ICartService
    {
        void AddToCart(int customerId, CartItemDto item);
        void UpdateQuantity(int customerId, int productId, int quantity);
        void RemoveFromCart(int customerId, int productId);
        List<CartItemDto> GetCart(int customerId);
        void ClearCart(int customerId);
    }

    public class CartService : ICartService
    {
        // Dictionary<CustomerId, List<CartItems>>
        private readonly Dictionary<int, List<CartItemDto>> _carts = new();

        public void AddToCart(int customerId, CartItemDto item)
        {
            if (!_carts.ContainsKey(customerId))
                _carts[customerId] = new List<CartItemDto>();

            var existing = _carts[customerId].FirstOrDefault(c => c.ProductId == item.ProductId);
            if (existing != null)
            {
                existing.Quantity += item.Quantity;
            }
            else
            {
                _carts[customerId].Add(item);
            }
        }

        public void UpdateQuantity(int customerId, int productId, int quantity)
        {
            var item = _carts[customerId].FirstOrDefault(c => c.ProductId == productId);
            if (item != null)
                item.Quantity = quantity;
        }

        public void RemoveFromCart(int customerId, int productId)
        {
            var item = _carts[customerId].FirstOrDefault(c => c.ProductId == productId);
            if (item != null)
                _carts[customerId].Remove(item);
        }

        public List<CartItemDto> GetCart(int customerId)
            => _carts.ContainsKey(customerId) ? _carts[customerId] : new List<CartItemDto>();

        public void ClearCart(int customerId)
        {
            if (_carts.ContainsKey(customerId))
                _carts[customerId].Clear();
        }
    }
}
