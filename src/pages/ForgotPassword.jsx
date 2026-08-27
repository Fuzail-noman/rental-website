import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldAlert } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", newPassword: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await forgotPassword(form.email, form.newPassword);
      toast.success("Password changed — sign in with your new password");
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Could not reset password";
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
        className="max-w-sm w-full"
      >
        <p className="eyebrow mb-3">Account recovery</p>
        <h1 className="font-display text-3xl mb-4">Reset your password</h1>

        <div className="flex gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 mb-8">
          <ShieldAlert size={17} className="text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-200/80 leading-relaxed">
            This sets a new password immediately once you submit your email —
            there's no verification step yet on this backend. Don't reuse a
            password you care about, and treat this link the way you would a
            shared computer.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-xs text-muted mb-1.5 block">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full bg-ink2 border border-line rounded-xl px-4 py-3 text-sm"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs text-muted mb-1.5 block">New password</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                required
                minLength={6}
                value={form.newPassword}
                onChange={(e) => setForm((f) => ({ ...f, newPassword: e.target.value }))}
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
            {loading ? "Updating…" : "Update password"} <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-sm text-muted mt-8 text-center">
          Remembered it? <Link to="/login" className="text-brass hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
