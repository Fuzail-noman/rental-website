import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";

const TYPES = ["All", "Villa", "House", "Loft", "Apartment", "Cottage"];
const SORTS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
  { value: "rating", label: "Top rated" },
];

export default function Listings() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("recommended");
  const [maxPrice, setMaxPrice] = useState(60000);

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase());
      const matchesType = type === "All" || p.type === type;
      const matchesPrice = p.pricePerNight <= maxPrice;
      return matchesQuery && matchesType && matchesPrice;
    });

    if (sort === "price-asc") list = [...list].sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [query, type, sort, maxPrice]);

  return (
    <div className="pt-32 pb-24 container-px">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="eyebrow mb-3">All listings</p>
        <h1 className="font-display text-3xl sm:text-4xl mb-2">Find your next stay</h1>
        <p className="text-parchment/60">{filtered.length} homes match your search</p>
      </motion.div>

      {/* Filters */}
      <div className="bg-ink2 border border-line rounded-2xl p-5 sm:p-6 mb-10 flex flex-col lg:flex-row gap-4 lg:items-center">
        <div className="flex items-center gap-3 flex-1 bg-ink border border-line rounded-xl px-4 py-3">
          <Search size={17} className="text-brass shrink-0" />
          <input
            type="text"
            placeholder="Search by name or location…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent w-full text-sm placeholder:text-muted"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`text-xs px-4 py-2.5 rounded-full border transition-colors ${
                type === t
                  ? "bg-brass text-ink border-brass"
                  : "border-line text-parchment/70 hover:border-brass/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 lg:ml-auto">
          <SlidersHorizontal size={15} className="text-brass shrink-0" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-ink border border-line rounded-lg text-sm px-3 py-2.5 text-parchment/80"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-10 max-w-sm">
        <div className="flex justify-between text-xs text-muted mb-2">
          <span>Max price / night</span>
          <span className="text-brass">Rs {maxPrice.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="15000"
          max="60000"
          step="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brass"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted">
          No homes match those filters. Try widening your search.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
