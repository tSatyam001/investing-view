import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export type SortField = "market_cap" | "current_price" | "price_change_percentage_24h";
export type SortDir = "asc" | "desc";

interface CryptoSortControlsProps {
  sortField: SortField;
  sortDir: SortDir;
  onSort: (field: SortField) => void;
}

const fields: { label: string; value: SortField }[] = [
  { label: "Market Cap", value: "market_cap" },
  { label: "Price", value: "current_price" },
  { label: "24h Change", value: "price_change_percentage_24h" },
];

const CryptoSortControls = ({ sortField, sortDir, onSort }: CryptoSortControlsProps) => (
  <div className="flex items-center gap-2">
    <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
    {fields.map((f) => (
      <Button
        key={f.value}
        variant={sortField === f.value ? "default" : "outline"}
        size="sm"
        onClick={() => onSort(f.value)}
        className="gap-1 text-xs"
      >
        {f.label}
        {sortField === f.value && (
          <ArrowUpDown className={`w-3 h-3 ${sortDir === "asc" ? "rotate-180" : ""}`} />
        )}
      </Button>
    ))}
  </div>
);

export default CryptoSortControls;
