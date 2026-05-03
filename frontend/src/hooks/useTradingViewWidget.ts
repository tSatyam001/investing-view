import { RefObject, useEffect, useRef } from "react";

type TradingViewConfig = Record<string, unknown>;

export const useTradingViewWidget = (
  containerRef: RefObject<HTMLDivElement>,
  scriptSrc: string,
  config: TradingViewConfig,
) => {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    const container = containerRef.current;
    if (!container) return;

    initializedRef.current = true;
    container.innerHTML = "";

    const widgetTarget = document.createElement("div");
    widgetTarget.className = "tradingview-widget-container__widget";

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = scriptSrc;
    script.async = true;
    script.text = JSON.stringify(config);

    container.appendChild(widgetTarget);
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
      initializedRef.current = false;
    };
  }, [containerRef, config, scriptSrc]);
};

