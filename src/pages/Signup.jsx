import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  fullName: "",
  phone: "",
  country: "Pakistan",
  city: "",
  email: "",
  password: "",
};

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(form);
      toast.success("Account created");
      navigate("/", { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Signup failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-16 container-px flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <p className="eyebrow mb-3">Join Meridian</p>
        <h1 className="font-display text-3xl mb-8">Create your account</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-xs text-muted mb-1.5 block">Full name</label>
            <input
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
              placeholder="Ayesha Khan"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs text-muted mb-1.5 block">Phone</label>
              <input
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
                placeholder="+92 3xx xxxxxxx"
              />
            </div>
            <div>
              <label className="text-xs text-muted mb-1.5 block">Country</label>
              <input
                name="country"
                required
                value={form.country}
                onChange={handleChange}
                className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-muted mb-1.5 block">City</label>
            <input
              name="city"
              required
              value={form.city}
              onChange={handleChange}
              className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
              placeholder="Karachi"
            />
          </div>

          <div>
            <label className="text-xs text-muted mb-1.5 block">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-xs text-muted mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                name="password"
                required
                minLength={6}
                value={form.password}
                onChange={handleChange}
                className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm pr-11"
                placeholder="At least 6 characters"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-brass"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brass text-ink rounded-full py-3.5 font-medium hover:bg-brassLight transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? "Creating account…" : "Create account"} <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-sm text-muted mt-8 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-brass hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
