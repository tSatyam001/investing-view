import { Star } from "lucide-react";
import CryptoMiniChart from "./CryptoMiniChart";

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

interface CryptoRowProps {
  coin: CoinData;
  isWatchlisted: boolean;
  onToggleWatchlist: (id: string) => void;
}

const fmt = (n: number) => {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  return `$${n.toLocaleString()}`;
};

const fmtSupply = (n: number) => {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  return n.toLocaleString();
};

const CryptoRow = ({ coin, isWatchlisted, onToggleWatchlist }: CryptoRowProps) => {
  const change = coin.price_change_percentage_24h ?? 0;
  const positive = change >= 0;
  const sparkData = coin.sparkline_in_7d?.price ?? [];
  // Downsample sparkline to ~30 points
  const sampled = sparkData.length > 30
    ? sparkData.filter((_, i) => i % Math.ceil(sparkData.length / 30) === 0)
    : sparkData;

  return (
    <tr className="border-b border-border hover:bg-muted/30 transition-colors">
      <td className="p-3 text-muted-foreground text-sm">{coin.market_cap_rank}</td>
      <td className="p-3">
        <div className="flex items-center gap-2">
          <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" loading="lazy" />
          <span className="font-medium text-foreground text-sm">{coin.name}</span>
          <span className="text-muted-foreground text-xs uppercase">{coin.symbol}</span>
        </div>
      </td>
      <td className="p-3 text-foreground font-medium text-sm">
        ${coin.current_price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
      </td>
      <td className={`p-3 text-sm font-medium ${positive ? "text-green-400" : "text-red-400"}`}>
        {positive ? "+" : ""}{change.toFixed(2)}%
      </td>
      <td className="p-3 text-muted-foreground text-sm">{fmt(coin.market_cap)}</td>
      <td className="p-3 text-muted-foreground text-sm hidden lg:table-cell">{fmt(coin.total_volume)}</td>
      <td className="p-3 text-muted-foreground text-sm hidden xl:table-cell">{fmtSupply(coin.circulating_supply)}</td>
      <td className="p-3 hidden md:table-cell">
        <CryptoMiniChart data={sampled} positive={positive} />
      </td>
      <td className="p-3">
        <button onClick={() => onToggleWatchlist(coin.id)} className="hover:scale-110 transition-transform">
          <Star className={`w-4 h-4 ${isWatchlisted ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
        </button>
      </td>
    </tr>
  );
};

// Mobile card version
export const CryptoCard = ({ coin, isWatchlisted, onToggleWatchlist }: CryptoRowProps) => {
  const change = coin.price_change_percentage_24h ?? 0;
  const positive = change >= 0;
  const sparkData = coin.sparkline_in_7d?.price ?? [];
  const sampled = sparkData.length > 30
    ? sparkData.filter((_, i) => i % Math.ceil(sparkData.length / 30) === 0)
    : sparkData;

  return (
    <div className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={coin.image} alt={coin.name} className="w-7 h-7 rounded-full" loading="lazy" />
          <div>
            <span className="font-medium text-foreground text-sm">{coin.name}</span>
            <span className="text-muted-foreground text-xs uppercase ml-1">{coin.symbol}</span>
          </div>
        </div>
        <button onClick={() => onToggleWatchlist(coin.id)}>
          <Star className={`w-4 h-4 ${isWatchlisted ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-foreground font-semibold">
          ${coin.current_price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
        </span>
        <span className={`text-sm font-medium ${positive ? "text-green-400" : "text-red-400"}`}>
          {positive ? "+" : ""}{change.toFixed(2)}%
        </span>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>MCap: {coin.market_cap >= 1e9 ? `$${(coin.market_cap / 1e9).toFixed(2)}B` : `$${(coin.market_cap / 1e6).toFixed(2)}M`}</span>
        <CryptoMiniChart data={sampled} positive={positive} />
      </div>
    </div>
  );
};

export default CryptoRow;
