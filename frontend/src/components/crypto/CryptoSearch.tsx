import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface CryptoSearchProps {
  value: string;
  onChange: (value: string) => void;
}

const CryptoSearch = ({ value, onChange }: CryptoSearchProps) => (
  <div className="relative w-full max-w-sm">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
    <Input
      placeholder="Search cryptocurrency..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="pl-10 bg-card border-border"
    />
  </div>
);

export default CryptoSearch;
