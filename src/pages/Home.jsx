import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Search, ShieldCheck, KeyRound, Sparkles } from "lucide-react";
import BlueprintHouse from "../components/BlueprintHouse";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";

const stats = [
  { value: "120+", label: "Homes drafted & listed" },
  { value: "4.8", label: "Average guest rating" },
  { value: "18", label: "Cities covered" },
  { value: "2 days", label: "Free cancellation window" },
];

const steps = [
  {
    icon: Search,
    title: "Draft your stay",
    desc: "Filter by city, size, and the details that matter — pool, view, quiet street.",
  },
  {
    icon: KeyRound,
    title: "Book it in",
    desc: "Reserve nights, upload your payment proof, and we confirm within hours.",
  },
  {
    icon: ShieldCheck,
    title: "Move in with confidence",
    desc: "Every listing is inspected in person. What you see is what you get the keys to.",
  },
];

export default function Home() {
  const featured = properties.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden blueprint-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />
        <div className="container-px relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-24 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="eyebrow mb-5">Modern homes, drawn up right</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-6">
              Rent architecture,
              <br />
              not just a room.
            </h1>
            <p className="text-parchment/70 text-base sm:text-lg max-w-lg mb-9 leading-relaxed">
              Meridian Estates lists homes we'd actually want to stay in —
              inspected in person, booked online, and ready in a few clicks.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/listings"
                className="inline-flex items-center gap-2 bg-brass text-ink px-7 py-3.5 rounded-full font-medium hover:bg-brassLight transition-colors"
              >
                Browse listings <ArrowRight size={17} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 border border-line px-7 py-3.5 rounded-full font-medium text-parchment/90 hover:border-brass hover:text-brass transition-colors"
              >
                How it works
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <BlueprintHouse className="w-full max-w-md" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="w-px h-8 bg-gradient-to-b from-brass to-transparent"
          />
        </motion.div>
      </section>

      {/* STATS */}
      <section className="border-y border-line bg-ink2">
        <div className="container-px py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center lg:text-left"
            >
              <p className="font-display text-3xl sm:text-4xl text-brass mb-1">{s.value}</p>
              <p className="text-xs sm:text-sm text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-px py-24">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow mb-3">Featured</p>
            <h2 className="font-display text-3xl sm:text-4xl">Homes worth the drive</h2>
          </div>
          <Link
            to="/listings"
            className="text-sm text-brass flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all listings <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-ink2 border-y border-line">
        <div className="container-px py-24">
          <div className="mb-14 max-w-xl">
            <p className="eyebrow mb-3">Process</p>
            <h2 className="font-display text-3xl sm:text-4xl mb-4">
              Three steps from browse to move-in.
            </h2>
            <p className="text-parchment/60">
              No agents, no back-and-forth calls. Reserve nights the same way
              you'd check out anywhere else.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative border border-line rounded-2xl p-7 bg-ink hover:border-brass/50 transition-colors"
              >
                <span className="text-xs text-muted">0{i + 1}</span>
                <div className="w-11 h-11 rounded-full border border-brass/40 flex items-center justify-center text-brass mb-5 mt-3">
                  <s.icon size={19} />
                </div>
                <h3 className="font-display text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-parchment/60 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-brass/30 bg-gradient-to-br from-teal/40 to-ink2 p-10 sm:p-16 text-center overflow-hidden"
        >
          <Sparkles className="mx-auto text-brass mb-5" size={28} />
          <h2 className="font-display text-3xl sm:text-4xl mb-4 max-w-2xl mx-auto">
            Your next stay is a few clicks and a signature away.
          </h2>
          <p className="text-parchment/60 mb-8 max-w-md mx-auto">
            Create an account, pick a home, and book directly — confirmation
            usually lands within a few hours.
          </p>
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 bg-brass text-ink px-8 py-3.5 rounded-full font-medium hover:bg-brassLight transition-colors"
          >
            Start browsing <ArrowRight size={17} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
