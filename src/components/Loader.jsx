import { motion } from "framer-motion";

export default function Loader({ label = "Loading" }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
      <div className="relative w-10 h-10">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-line"
        />
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-brass"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
        />
      </div>
      <p className="text-xs tracking-[0.2em] uppercase text-muted">{label}</p>
    </div>
  );
}
