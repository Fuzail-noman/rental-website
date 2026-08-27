import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/listings", label: "Listings" },
  { to: "/my-rentals", label: "My Rentals", auth: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-line py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-px flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-full border border-brass flex items-center justify-center text-brass text-sm font-display group-hover:bg-brass group-hover:text-ink transition-colors">
            M
          </span>
          <span className="font-display text-lg tracking-wide">
            Meridian <span className="text-brass">Estates</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links
            .filter((l) => !l.auth || isAuthenticated)
            .map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors relative py-1 ${
                    isActive ? "text-brass" : "text-parchment/80 hover:text-brass"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm tracking-wide flex items-center gap-1 ${
                  isActive ? "text-brass" : "text-parchment/80 hover:text-brass"
                }`
              }
            >
              <ShieldCheck size={15} /> Admin
            </NavLink>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <Link
            to="/cart"
            className="relative text-parchment/80 hover:text-brass transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-brass text-ink text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-parchment/70 flex items-center gap-1.5">
                <User size={15} className="text-brass" />
                {user?.fullName?.split(" ")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-parchment/70 hover:text-brass flex items-center gap-1.5 transition-colors"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm bg-brass text-ink px-5 py-2 rounded-full font-medium hover:bg-brassLight transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>

        <button
          className="md:hidden text-parchment"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-ink/95 backdrop-blur-md border-t border-line mt-4"
          >
            <div className="container-px py-6 flex flex-col gap-5">
              {links
                .filter((l) => !l.auth || isAuthenticated)
                .map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="text-parchment/90 text-base"
                  >
                    {l.label}
                  </Link>
                ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="text-parchment/90 text-base flex items-center gap-2"
                >
                  <ShieldCheck size={16} /> Admin
                </Link>
              )}
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="text-parchment/90 text-base flex items-center gap-2"
              >
                <ShoppingBag size={16} /> Cart ({count})
              </Link>
              <div className="h-px bg-line" />
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="text-left text-parchment/90 text-base flex items-center gap-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="bg-brass text-ink px-5 py-2.5 rounded-full font-medium text-center"
                >
                  Sign in
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
