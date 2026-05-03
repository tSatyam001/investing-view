import { useRef } from "react";
import { useTradingViewWidget } from "@/hooks/useTradingViewWidget";

const SCRIPT_SRC =
  "https://s3.tradingview.com/external-embedding/embed-widget-hotlists.js";

const WIDGET_CONFIG: Record<string, unknown> = {
  colorTheme: "dark",
  dateRange: "12M",
  exchange: "BSE",
  showChart: false,
  width: "100%",
  height: "460",
  locale: "en",
  showSymbolLogo: true,
  showFloatingTooltip: false,
  isTransparent: true,
};

const TopMovers = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useTradingViewWidget(containerRef, SCRIPT_SRC, WIDGET_CONFIG);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-slate-100 mb-3">Top Gainers / Losers</h2>
      <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-lg p-4 overflow-x-auto">
        <div ref={containerRef} className="tradingview-widget-container min-w-[700px]" />
      </div>
    </section>
  );
};

export default TopMovers;
