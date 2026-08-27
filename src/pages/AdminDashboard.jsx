import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ImageIcon, Search } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";
import StatusBadge from "../components/StatusBadge";

const STATUS_OPTIONS = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const FILTERS = ["all", ...STATUS_OPTIONS];

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      if (data.success) setOrders(data.orders);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load orders");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, status) {
    setUpdatingId(id);
    try {
      const { data } = await api.patch(`/orders/${id}/status`, { status });
      if (data.success) {
        toast.success("Status updated");
        setOrders((prev) => prev.map((o) => (o._id === id ? data.order : o)));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    } finally {
      setUpdatingId(null);
    }
  }

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = filter === "all" || o.status === filter;
      const matchesQuery =
        !query ||
        o.shipping?.name?.toLowerCase().includes(query.toLowerCase()) ||
        o.shipping?.phone?.includes(query) ||
        o._id.includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [orders, filter, query]);

  const totals = useMemo(() => {
    const revenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.totalPKR, 0);
    return {
      revenue,
      count: orders.length,
      pending: orders.filter((o) => o.status === "pending").length,
    };
  }, [orders]);

  if (loading) return <div className="pt-32"><Loader label="Loading dashboard" /></div>;

  return (
    <div className="pt-28 pb-24 container-px">
      <div className="flex items-center gap-2 mb-3">
        <ShieldCheck size={16} className="text-brass" />
        <p className="eyebrow">Admin</p>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl mb-10">Rental bookings</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <StatCard label="Total bookings" value={totals.count} />
        <StatCard label="Awaiting review" value={totals.pending} />
        <StatCard label="Revenue (active)" value={`Rs ${totals.revenue.toLocaleString()}`} />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex items-center gap-3 flex-1 bg-ink2 border border-line rounded-xl px-4 py-3">
          <Search size={16} className="text-brass shrink-0" />
          <input
            placeholder="Search by name, phone, or booking id…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent w-full text-sm placeholder:text-muted"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-4 py-2.5 rounded-full border capitalize transition-colors ${
                filter === f
                  ? "bg-brass text-ink border-brass"
                  : "border-line text-parchment/70 hover:border-brass/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted">No bookings match this filter.</div>
      ) : (
        <div className="overflow-x-auto -mx-2">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted uppercase tracking-wide border-b border-line">
                <th className="px-2 py-3 font-medium">Renter</th>
                <th className="px-2 py-3 font-medium">Booking</th>
                <th className="px-2 py-3 font-medium">Receipt</th>
                <th className="px-2 py-3 font-medium">Total</th>
                <th className="px-2 py-3 font-medium">Status</th>
                <th className="px-2 py-3 font-medium">Update</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <motion.tr
                  key={order._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                  className="border-b border-line/60 hover:bg-ink2/60"
                >
                  <td className="px-2 py-4">
                    <p className="text-parchment/90">{order.shipping?.name}</p>
                    <p className="text-xs text-muted">{order.shipping?.phone}</p>
                    <p className="text-xs text-muted">
                      {order.shipping?.city}, {order.shipping?.country}
                    </p>
                  </td>
                  <td className="px-2 py-4">
                    <p className="text-xs text-muted mb-1">#{order._id.slice(-8)}</p>
                    <p className="text-parchment/80">
                      {order.items?.length} home{order.items?.length > 1 ? "s" : ""}
                    </p>
                  </td>
                  <td className="px-2 py-4">
                    {order.advancePayment?.receiptImage ? (
                      <a
                        href={order.advancePayment.receiptImage}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-brass hover:underline"
                      >
                        <ImageIcon size={14} /> View
                      </a>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-2 py-4 font-display text-brass whitespace-nowrap">
                    Rs {order.totalPKR?.toLocaleString()}
                  </td>
                  <td className="px-2 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-2 py-4">
                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="bg-ink border border-line rounded-lg text-xs px-3 py-2 text-parchment/80 disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-ink2 border border-line rounded-2xl p-6">
      <p className="text-xs text-muted mb-2">{label}</p>
      <p className="font-display text-2xl text-brass">{value}</p>
    </div>
  );
}
