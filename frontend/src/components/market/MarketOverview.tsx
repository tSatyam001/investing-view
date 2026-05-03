import { useRef } from "react";
import { useTradingViewWidget } from "@/hooks/useTradingViewWidget";

const SCRIPT_SRC =
  "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";

const WIDGET_CONFIG: Record<string, unknown> = {
  colorTheme: "dark",
  dateRange: "12M",
  showChart: true,
  locale: "en",
  width: "100%",
  height: "400",
  tabs: [
    {
      title: "Indian Indices",
      symbols: [
        { s: "BSE:SENSEX", d: "SENSEX" },
        { s: "BSE:BSE500", d: "BSE 500" },
        { s: "BSE:BANK", d: "BANKEX" },
        { s: "BSE:IT", d: "BSE IT" },
        { s: "BSE:FMCG", d: "BSE FMCG" },
      ],
    },
  ],
};

const MarketOverview = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useTradingViewWidget(containerRef, SCRIPT_SRC, WIDGET_CONFIG);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-slate-100 mb-3">Market Overview</h2>
      <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-lg p-4 overflow-x-auto">
        <div ref={containerRef} className="tradingview-widget-container min-w-[700px]" />
      </div>
    </section>
  );
};

export default MarketOverview;
