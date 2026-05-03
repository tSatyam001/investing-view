import { useIsMobile } from "@/hooks/use-mobile";
import CryptoRow, { CryptoCard } from "./CryptoRow";
import { Skeleton } from "@/components/ui/skeleton";

interface CoinData {
  id: string;
  market_cap_rank: number;
  image: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  circulating_supply: number;
  sparkline_in_7d?: { price: number[] };
}

interface CryptoTableProps {
  coins: CoinData[];
  loading: boolean;
  error: boolean;
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
}

const SkeletonRows = () => (
  <>
    {Array.from({ length: 10 }).map((_, i) => (
      <tr key={i} className="border-b border-border">
        {Array.from({ length: 9 }).map((_, j) => (
          <td key={j} className="p-3">
            <Skeleton className="h-5 w-full" />
          </td>
        ))}
      </tr>
    ))}
  </>
);

const SkeletonCards = () => (
  <div className="grid grid-cols-1 gap-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <Skeleton key={i} className="h-28 w-full rounded-xl" />
    ))}
  </div>
);

const CryptoTable = ({ coins, loading, error, watchlist, onToggleWatchlist }: CryptoTableProps) => {
  const isMobile = useIsMobile();

  if (error) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        Unable to load crypto market data. Please refresh.
      </div>
    );
  }

  if (isMobile) {
    if (loading) return <SkeletonCards />;
    return (
      <div className="grid grid-cols-1 gap-3">
        {coins.map((coin) => (
          <CryptoCard
            key={coin.id}
            coin={coin}
            isWatchlisted={watchlist.includes(coin.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 sticky top-0 z-10">
            <tr>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium">#</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium">Coin</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium">Price</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium">24h %</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium">Market Cap</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium hidden lg:table-cell">Volume</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium hidden xl:table-cell">Supply</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium hidden md:table-cell">7d Chart</th>
              <th className="p-3 text-left text-muted-foreground uppercase text-xs font-medium w-10"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? <SkeletonRows /> : coins.map((coin) => (
              <CryptoRow
                key={coin.id}
                coin={coin}
                isWatchlisted={watchlist.includes(coin.id)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoTable;
