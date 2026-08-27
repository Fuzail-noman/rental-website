import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";

// lucide-react no longer ships brand/social icons, so these are small
// inline outlines kept consistent with the rest of the icon set.
function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M15 8h-2a2 2 0 0 0-2 2v2H9v3h2v7h3v-7h2.2l.8-3H14v-1.5c0-.6.4-1 1-1h1.5V8Z" />
    </svg>
  );
}
function TwitterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4 4l7.2 9.6L4.4 20H7l5-5.4L16 20h4l-7.6-10L19.6 4H17l-4.6 5L8 4H4Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink2 border-t border-line mt-24">
      <div className="container-px py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-full border border-brass flex items-center justify-center text-brass text-sm font-display">
              M
            </span>
            <span className="font-display text-lg">
              Meridian <span className="text-brass">Estates</span>
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            Architectural homes, drawn up and rented out. Every listing is
            inspected in person before it goes live.
          </p>
          <div className="flex gap-4 mt-5 text-muted">
            <InstagramIcon className="hover:text-brass transition-colors cursor-pointer" />
            <FacebookIcon className="hover:text-brass transition-colors cursor-pointer" />
            <TwitterIcon className="hover:text-brass transition-colors cursor-pointer" />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-3 text-sm text-parchment/80">
            <li><Link to="/listings" className="hover:text-brass transition-colors">All listings</Link></li>
            <li><Link to="/my-rentals" className="hover:text-brass transition-colors">My rentals</Link></li>
            <li><Link to="/cart" className="hover:text-brass transition-colors">Cart</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Account</p>
          <ul className="space-y-3 text-sm text-parchment/80">
            <li><Link to="/login" className="hover:text-brass transition-colors">Sign in</Link></li>
            <li><Link to="/signup" className="hover:text-brass transition-colors">Create account</Link></li>
            <li><Link to="/forgot-password" className="hover:text-brass transition-colors">Reset password</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Contact</p>
          <ul className="space-y-3 text-sm text-parchment/80">
            <li className="flex items-center gap-2"><MapPin size={15} className="text-brass shrink-0" /> Clifton, Karachi, PK</li>
            <li className="flex items-center gap-2"><Phone size={15} className="text-brass shrink-0" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail size={15} className="text-brass shrink-0" /> stay@meridianestates.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} Meridian Estates. All rights reserved.
      </div>
    </footer>
  );
}
