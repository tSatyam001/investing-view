import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CryptoSearch from "@/components/crypto/CryptoSearch";
import CryptoSortControls, { SortField, SortDir } from "@/components/crypto/CryptoSortControls";
import CryptoWatchlistFilter from "@/components/crypto/CryptoWatchlist";
import CryptoTable from "@/components/crypto/CryptoTable";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h";

const WATCHLIST_KEY = "investingview_crypto_watchlist";

const loadWatchlist = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
  } catch {
    return [];
  }
};

const CryptoDashboard = () => {
  const [coins, setCoins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("market_cap");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [watchlist, setWatchlist] = useState<string[]>(loadWatchlist);
  const [showWatchlist, setShowWatchlist] = useState(false);

  const fetchCoins = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setCoins(data);
      setError(false);
    } catch {
      if (coins.length === 0) setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoins();
    const interval = setInterval(fetchCoins, 10000);
    return () => clearInterval(interval);
  }, [fetchCoins]);

  const toggleWatchlist = (id: string) => {
    setWatchlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  // Filter & sort
  let filtered = coins;
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
    );
  }
  if (showWatchlist) {
    filtered = filtered.filter((c) => watchlist.includes(c.id));
  }
  filtered = [...filtered].sort((a, b) => {
    const aVal = a[sortField] ?? 0;
    const bVal = b[sortField] ?? 0;
    return sortDir === "desc" ? bVal - aVal : aVal - bVal;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="mb-6">
            <h1 className="font-display text-2xl md:text-3xl text-foreground">
              Crypto Market Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Track real-time cryptocurrency prices and market data
            </p>
            <p className="text-xs text-muted-foreground/70 mt-2">
              Live crypto market data (auto-refresh every 10s)
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6 flex-wrap">
            <CryptoSearch value={search} onChange={setSearch} />
            <CryptoSortControls sortField={sortField} sortDir={sortDir} onSort={handleSort} />
            <CryptoWatchlistFilter active={showWatchlist} onToggle={() => setShowWatchlist(!showWatchlist)} />
          </div>

          {/* Table */}
          <CryptoTable
            coins={filtered}
            loading={loading}
            error={error}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CryptoDashboard;
