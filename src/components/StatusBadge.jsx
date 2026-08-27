const STYLES = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  shipped: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  delivered: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

// Note: statuses come from the shared backend (built for a product order
// flow). For rentals: pending = awaiting confirmation, confirmed = booking
// confirmed, shipped = keys/access being arranged, delivered = check-in done.
const LABELS = {
  pending: "Pending review",
  confirmed: "Confirmed",
  shipped: "Access arranged",
  delivered: "Checked in",
  cancelled: "Cancelled",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.pending;
  const label = LABELS[status] || status;
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${style}`}
    >
      {label}
    </span>
  );
}
