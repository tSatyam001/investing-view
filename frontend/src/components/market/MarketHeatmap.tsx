import { useRef } from "react";
import { useTradingViewWidget } from "@/hooks/useTradingViewWidget";

const SCRIPT_SRC =
  "https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js";

const WIDGET_CONFIG: Record<string, unknown> = {
  dataSource: "BSE",
  grouping: "sector",
  blockSize: "market_cap_basic",
  blockColor: "change",
  colorTheme: "dark",
  width: "100%",
  height: "500",
};

const MarketHeatmap = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useTradingViewWidget(containerRef, SCRIPT_SRC, WIDGET_CONFIG);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-3">US Market Heatmap</h2>
      <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-lg p-4 overflow-x-auto">
        <div ref={containerRef} className="tradingview-widget-container min-w-[700px]" />
      </div>
    </section>
  );
};

export default MarketHeatmap;
