import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface CryptoWatchlistProps {
  active: boolean;
  onToggle: () => void;
}

const CryptoWatchlistFilter = ({ active, onToggle }: CryptoWatchlistProps) => (
  <Button
    variant={active ? "default" : "outline"}
    size="sm"
    onClick={onToggle}
    className="gap-1"
  >
    <Star className={`w-4 h-4 ${active ? "fill-current" : ""}`} />
    Show Watchlist
  </Button>
);

export default CryptoWatchlistFilter;
