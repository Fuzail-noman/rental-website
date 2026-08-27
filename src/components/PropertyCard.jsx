import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BedDouble, Bath, Users, Star, MapPin } from "lucide-react";

export default function PropertyCard({ property, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
      className="group bg-ink2 border border-line rounded-2xl overflow-hidden hover:border-brass/60 transition-colors"
    >
      <Link to={`/listings/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 bg-ink/80 backdrop-blur-sm text-brass text-[11px] tracking-wide uppercase px-3 py-1 rounded-full border border-brass/30">
            {property.type}
          </span>
          <span className="absolute top-3 right-3 bg-ink/80 backdrop-blur-sm text-parchment text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
            <Star size={12} className="text-brass fill-brass" /> {property.rating}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3 className="font-display text-lg leading-snug group-hover:text-brass transition-colors">
              {property.title}
            </h3>
          </div>
          <p className="text-sm text-muted flex items-center gap-1 mb-4">
            <MapPin size={13} className="text-brass shrink-0" /> {property.location}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted mb-4">
            <span className="flex items-center gap-1">
              <BedDouble size={14} /> {property.bedrooms}
            </span>
            <span className="flex items-center gap-1">
              <Bath size={14} /> {property.bathrooms}
            </span>
            <span className="flex items-center gap-1">
              <Users size={14} /> {property.guests}
            </span>
          </div>

          <div className="flex items-end justify-between pt-4 border-t border-line">
            <div>
              <span className="font-display text-xl text-brass">
                Rs {property.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-muted"> / night</span>
            </div>
            <span className="text-xs text-parchment/70 group-hover:text-brass transition-colors">
              View details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
