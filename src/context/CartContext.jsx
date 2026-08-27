import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);

// Each cart line = one property booked for a number of nights.
// { productId, name, price (per night, PKR), quantity (nights), image }

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem("meridian_cart");
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem("meridian_cart", JSON.stringify(items));
  }, [items]);

  function addToCart(property, nights = 2) {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === property.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === property.id
            ? { ...i, quantity: i.quantity + nights }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: property.id,
          name: property.title,
          price: property.pricePerNight,
          quantity: nights,
          image: property.image,
          location: property.location,
        },
      ];
    });
    toast.success(`${property.title} added — ${nights} night(s)`);
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  const subtotalPKR = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const nightsTotal = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotalPKR,
        nightsTotal,
        count: items.length,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
