import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        // Load from localStorage when app starts
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Save to localStorage whenever cart changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // ✅ onAddCart method
    const onAddCart = (product, qty = 1) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + qty }
                        : item
                );
            }
            return [...prev, { ...product, quantity: qty }];
        });
    };

    const onRemoveCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const updateCartQuantity = (productId, newQty) => {

        const product = cart.find((item) => item.id == productId)
        if (product.quantity + newQty <= 0) {
            onRemoveCart(productId)
            return;
        }


        setCart((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity + newQty } : item
            )
        );
    };

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, onAddCart, onRemoveCart, clearCart, updateCartQuantity }}>
            {children}
        </CartContext.Provider>
    );
};
