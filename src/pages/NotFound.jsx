import { Link } from "react-router-dom";
import BlueprintHouse from "../components/BlueprintHouse";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center pt-20 container-px">
      <BlueprintHouse className="w-52 mb-6" animate={false} />
      <p className="eyebrow mb-3">404</p>
      <h1 className="font-display text-3xl mb-4">This blueprint doesn't exist.</h1>
      <p className="text-muted mb-8">The page you're looking for was never drawn up.</p>
      <Link to="/" className="bg-brass text-ink px-7 py-3 rounded-full font-medium hover:bg-brassLight transition-colors">
        Back home
      </Link>
    </div>
  );
}
