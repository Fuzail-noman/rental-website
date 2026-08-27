import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UploadCloud, CheckCircle2, ArrowRight, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const DELIVERY_FEE_PAKISTAN = 4000;
const DELIVERY_FEE_INTERNATIONAL = 11000;

export default function Checkout() {
  const { items, subtotalPKR, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.fullName || "",
    phone: user?.phone || "",
    country: user?.country || "Pakistan",
    city: user?.city || "",
  });
  const [receipt, setReceipt] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const isPakistan = form.country.trim().toLowerCase() === "pakistan";
  const deliveryFee = isPakistan ? DELIVERY_FEE_PAKISTAN : DELIVERY_FEE_INTERNATIONAL;
  const total = subtotalPKR + deliveryFee;

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setReceipt(file);
    setPreview(URL.createObjectURL(file));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Required";
    if (!form.phone.trim()) next.phone = "Required";
    if (!form.country.trim()) next.country = "Required";
    if (!form.city.trim()) next.city = "Required";
    if (!receipt) next.receipt = "Upload your payment screenshot";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      navigate("/listings");
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("phone", form.phone);
      fd.append("country", form.country);
      fd.append("city", form.city);
      fd.append("items", JSON.stringify(items));
      fd.append("subtotalPKR", String(subtotalPKR));
      fd.append("receipt", receipt);

      const { data } = await api.post("/orders", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (!data.success) throw new Error(data.message || "Could not place booking");

      toast.success("Booking submitted!");
      clearCart();
      navigate(`/my-rentals`, { state: { justBooked: true } });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-28 pb-24 container-px">
      <p className="eyebrow mb-3">Checkout</p>
      <h1 className="font-display text-3xl sm:text-4xl mb-10">Confirm your booking</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ink2 border border-line rounded-2xl p-6 sm:p-7"
          >
            <h2 className="font-display text-lg mb-5">Renter details</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
              <Field label="Phone number" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} />
              <Field label="Country" name="country" value={form.country} onChange={handleChange} error={errors.country} />
              <Field label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-ink2 border border-line rounded-2xl p-6 sm:p-7"
          >
            <h2 className="font-display text-lg mb-2">Payment</h2>
            <p className="text-sm text-parchment/60 mb-5">
              Transfer <span className="text-brass">Rs {total.toLocaleString()}</span> to our
              account below, then upload a screenshot of the receipt.
            </p>
            <div className="bg-ink border border-line rounded-xl p-4 mb-6 text-sm space-y-1.5">
              <p className="text-muted">Bank: Meridian Trust Bank</p>
              <p className="text-muted">Account title: Meridian Estates Pvt Ltd</p>
              <p className="text-muted">Account number: 0123 4567 8901</p>
            </div>

            <label
              htmlFor="receipt"
              className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl py-10 cursor-pointer transition-colors ${
                errors.receipt ? "border-red-400/50" : "border-line hover:border-brass/50"
              }`}
            >
              {preview ? (
                <img src={preview} alt="Receipt preview" className="max-h-40 rounded-lg" />
              ) : (
                <>
                  <UploadCloud size={26} className="text-brass" />
                  <span className="text-sm text-parchment/70">Click to upload payment screenshot</span>
                  <span className="text-xs text-muted">PNG or JPG, up to 5MB</span>
                </>
              )}
              <input
                id="receipt"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
              />
            </label>
            {receipt && (
              <p className="flex items-center gap-2 text-xs text-emerald-400 mt-3">
                <CheckCircle2 size={14} /> {receipt.name}
              </p>
            )}
            {errors.receipt && (
              <p className="text-xs text-red-400 mt-3 flex items-center gap-1.5">
                <ImageIcon size={13} /> {errors.receipt}
              </p>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="h-fit bg-ink2 border border-line rounded-2xl p-6 sticky top-28"
        >
          <h3 className="font-display text-lg mb-5">Booking summary</h3>
          <div className="space-y-2 text-sm max-h-52 overflow-y-auto mb-5 pr-1">
            {items.map((i) => (
              <div key={i.productId} className="flex justify-between text-parchment/70">
                <span className="truncate pr-2">{i.name} × {i.quantity}n</span>
                <span className="shrink-0">Rs {(i.price * i.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm text-parchment/70 pt-4 border-t border-line mb-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>Rs {subtotalPKR.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Handover fee ({isPakistan ? "Pakistan" : "International"})</span>
              <span>Rs {deliveryFee.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-line font-medium mb-6">
            <span>Total</span>
            <span className="text-brass font-display text-lg">Rs {total.toLocaleString()}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brass text-ink rounded-full py-3.5 font-medium hover:bg-brassLight transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Confirm booking"} <ArrowRight size={16} />
          </button>
        </motion.div>
      </form>
    </div>
  );
}

function Field({ label, name, value, onChange, error }) {
  return (
    <div>
      <label className="text-xs text-muted mb-1.5 block">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-ink border rounded-xl px-4 py-3 text-sm ${
          error ? "border-red-400/60" : "border-line"
        }`}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
