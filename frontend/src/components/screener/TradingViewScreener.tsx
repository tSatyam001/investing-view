import { useRef } from "react";
import { useTradingViewWidget } from "@/hooks/useTradingViewWidget";

const SCRIPT_SRC =
  "https://s3.tradingview.com/external-embedding/embed-widget-screener.js";

const WIDGET_CONFIG: Record<string, unknown> = {
  width: "100%",
  height: "800",
  defaultColumn: "overview",
  defaultScreen: "general",
  market: "india",
  showToolbar: true,
  colorTheme: "dark",
  locale: "en",
};

const TradingViewScreener = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useTradingViewWidget(containerRef, SCRIPT_SRC, WIDGET_CONFIG);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-3">Full Stock Screener</h2>
      <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-lg p-4 overflow-x-auto">
        <div ref={containerRef} className="tradingview-widget-container min-w-[900px]" />
      </div>
    </section>
  );
};

export default TradingViewScreener;
