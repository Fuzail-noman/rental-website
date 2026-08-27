import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BedDouble,
  Bath,
  Users,
  Star,
  MapPin,
  Ruler,
  Minus,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { getPropertyById } from "../data/properties";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function PropertyDetail() {
  const { id } = useParams();
  const property = getPropertyById(id);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [nights, setNights] = useState(2);
  const [activeImg, setActiveImg] = useState(0);

  if (!property) {
    return (
      <div className="pt-40 pb-24 text-center container-px">
        <p className="text-muted mb-6">That listing doesn't exist anymore.</p>
        <Link to="/listings" className="text-brass">Back to listings</Link>
      </div>
    );
  }

  const total = property.pricePerNight * nights;

  function handleBook() {
    addToCart(property, nights);
  }

  function handleBookNow() {
    addToCart(property, nights);
    navigate("/cart");
  }

  return (
    <div className="pt-28 pb-24 container-px">
      <Link
        to="/listings"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-brass transition-colors mb-6"
      >
        <ArrowLeft size={15} /> Back to listings
      </Link>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Gallery + details */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden aspect-[4/3] mb-3"
          >
            <img
              src={property.gallery[activeImg]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {property.gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImg(i)}
                className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-colors ${
                  activeImg === i ? "border-brass" : "border-transparent"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <span className="eyebrow">{property.type}</span>
          <h1 className="font-display text-3xl sm:text-4xl mt-2 mb-3">{property.title}</h1>
          <p className="text-muted flex items-center gap-1.5 mb-6">
            <MapPin size={15} className="text-brass" /> {property.location}
          </p>

          <div className="flex flex-wrap gap-6 border-y border-line py-6 mb-8">
            <div className="flex items-center gap-2 text-sm">
              <BedDouble size={18} className="text-brass" /> {property.bedrooms} bedrooms
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Bath size={18} className="text-brass" /> {property.bathrooms} bathrooms
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users size={18} className="text-brass" /> Up to {property.guests} guests
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Ruler size={18} className="text-brass" /> {property.sizeSqft.toLocaleString()} sqft
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Star size={18} className="text-brass fill-brass" /> {property.rating} ({property.reviews} reviews)
            </div>
          </div>

          <h2 className="font-display text-xl mb-3">About this home</h2>
          <p className="text-parchment/70 leading-relaxed mb-6">{property.description}</p>

          <div className="flex flex-wrap gap-2">
            {property.tags.map((t) => (
              <span key={t} className="text-xs border border-line rounded-full px-3 py-1.5 text-parchment/70">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Booking widget */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sticky top-28 bg-ink2 border border-line rounded-2xl p-7"
          >
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="font-display text-2xl text-brass">
                  Rs {property.pricePerNight.toLocaleString()}
                </span>
                <span className="text-sm text-muted"> / night</span>
              </div>
              <span className="flex items-center gap-1 text-sm text-parchment/70">
                <Star size={14} className="text-brass fill-brass" /> {property.rating}
              </span>
            </div>

            <label className="text-xs text-muted mb-2 block">Number of nights</label>
            <div className="flex items-center justify-between border border-line rounded-xl px-4 py-3 mb-6">
              <button
                onClick={() => setNights((n) => Math.max(1, n - 1))}
                className="w-8 h-8 rounded-full border border-line flex items-center justify-center hover:border-brass hover:text-brass transition-colors"
                aria-label="Decrease nights"
              >
                <Minus size={14} />
              </button>
              <span className="font-display text-lg">{nights}</span>
              <button
                onClick={() => setNights((n) => n + 1)}
                className="w-8 h-8 rounded-full border border-line flex items-center justify-center hover:border-brass hover:text-brass transition-colors"
                aria-label="Increase nights"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="space-y-2 text-sm mb-6">
              <div className="flex justify-between text-parchment/70">
                <span>Rs {property.pricePerNight.toLocaleString()} × {nights} nights</span>
                <span>Rs {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-medium pt-3 border-t border-line">
                <span>Subtotal</span>
                <span className="text-brass">Rs {total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-muted pt-1">
                Delivery/handover fee is calculated at checkout.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleBookNow}
                className="bg-brass text-ink rounded-full py-3.5 font-medium hover:bg-brassLight transition-colors"
              >
                Book now
              </button>
              <button
                onClick={handleBook}
                className="border border-line rounded-full py-3.5 font-medium text-parchment/80 hover:border-brass hover:text-brass transition-colors"
              >
                Add to cart
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
