import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarketHeatmap from "@/components/market/MarketHeatmap";
import TradingViewScreener from "@/components/screener/TradingViewScreener";

const StockScreener = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <section className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl text-slate-100">
                Stock Market Terminal
              </h1>
              <p className="text-sm text-slate-400 mt-1">Live NSE &amp; BSE market data</p>
            </div>
            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 whitespace-nowrap">
              Powered by TradingView
            </span>
          </section>

          <MarketHeatmap />
          <TradingViewScreener />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StockScreener;
