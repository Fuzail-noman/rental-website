import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { PackageOpen, X, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";
import StatusBadge from "../components/StatusBadge";

export default function MyRentals() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.justBooked) {
      toast.success("Booking received — we'll confirm it shortly.");
    }
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchOrders() {
    setLoading(true);
    try {
      const { data } = await api.get("/orders/mine");
      if (data.success) setOrders(data.orders);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load your rentals");
    } finally {
      setLoading(false);
    }
  }

  async function handleCancel(id) {
    setCancellingId(id);
    try {
      const { data } = await api.patch(`/orders/${id}/cancel`);
      if (data.success) {
        toast.success("Booking cancelled");
        setOrders((prev) => prev.map((o) => (o._id === id ? data.order : o)));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel this booking");
    } finally {
      setCancellingId(null);
    }
  }

  if (loading) return <div className="pt-32"><Loader label="Loading your rentals" /></div>;

  return (
    <div className="pt-28 pb-24 container-px">
      <p className="eyebrow mb-3">Your bookings</p>
      <h1 className="font-display text-3xl sm:text-4xl mb-10">My rentals</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <PackageOpen size={36} className="text-muted mx-auto mb-5" />
          <p className="text-muted mb-8">You haven't booked a stay yet.</p>
          <Link
            to="/listings"
            className="inline-flex bg-brass text-ink px-7 py-3 rounded-full font-medium hover:bg-brassLight transition-colors"
          >
            Browse listings
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order, i) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="bg-ink2 border border-line rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs text-muted mb-1 flex items-center gap-1.5">
                    <Calendar size={13} />
                    {new Date(order.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-muted">Booking #{order._id.slice(-8)}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              <div className="space-y-2 mb-5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-parchment/80">
                    <span>{item.name} × {item.quantity} nights</span>
                    <span>Rs {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
                <div className="text-sm text-parchment/60">
                  Subtotal Rs {order.subtotalPKR.toLocaleString()} + Rs{" "}
                  {order.deliveryFeePKR.toLocaleString()} fee
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-lg text-brass">
                    Rs {order.totalPKR.toLocaleString()}
                  </span>
                  {["pending", "confirmed"].includes(order.status) && (
                    <button
                      onClick={() => handleCancel(order._id)}
                      disabled={cancellingId === order._id}
                      className="text-xs flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                    >
                      <X size={13} />
                      {cancellingId === order._id ? "Cancelling…" : "Cancel booking"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
