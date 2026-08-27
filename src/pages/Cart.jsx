import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotalPKR } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    navigate("/checkout");
  }

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 container-px text-center">
        <ShoppingBag size={40} className="text-muted mx-auto mb-5" />
        <h1 className="font-display text-2xl mb-3">Your cart is empty</h1>
        <p className="text-muted mb-8">Browse listings and add a stay to get started.</p>
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 bg-brass text-ink px-7 py-3 rounded-full font-medium hover:bg-brassLight transition-colors"
        >
          Browse listings <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 container-px">
      <p className="eyebrow mb-3">Your cart</p>
      <h1 className="font-display text-3xl sm:text-4xl mb-10">Review your stays</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, i) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="flex gap-4 bg-ink2 border border-line rounded-2xl p-4 sm:p-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg truncate">{item.name}</h3>
                    <p className="text-xs text-muted mb-2">{item.location}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-muted hover:text-red-400 transition-colors shrink-0"
                    aria-label="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                  <div className="flex items-center gap-3 border border-line rounded-full px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="text-parchment/70 hover:text-brass transition-colors"
                      aria-label="Decrease nights"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="text-sm w-16 text-center">{item.quantity} nights</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="text-parchment/70 hover:text-brass transition-colors"
                      aria-label="Increase nights"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <span className="font-display text-brass">
                    Rs {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="h-fit bg-ink2 border border-line rounded-2xl p-6 sticky top-28"
        >
          <h3 className="font-display text-lg mb-5">Order summary</h3>
          <div className="space-y-3 text-sm text-parchment/70 mb-5">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>Rs {subtotalPKR.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Handover fee</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <div className="flex justify-between pt-4 border-t border-line font-medium mb-6">
            <span>Total</span>
            <span className="text-brass font-display text-lg">
              Rs {subtotalPKR.toLocaleString()}+
            </span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-brass text-ink rounded-full py-3.5 font-medium hover:bg-brassLight transition-colors flex items-center justify-center gap-2"
          >
            Proceed to checkout <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
