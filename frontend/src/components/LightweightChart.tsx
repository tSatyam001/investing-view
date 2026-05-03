import { useEffect, useRef, useState, useCallback } from "react";
import { 
  createChart, 
  IChartApi, 
  ISeriesApi, 
  ColorType, 
  UTCTimestamp,
  CandlestickSeries,
  SeriesDataItemTypeMap
} from "lightweight-charts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";

interface LightweightChartProps {
  symbol?: string;
  height?: number;
}

interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

type IntervalType = "1m" | "5m" | "15m" | "30m" | "1h" | "4h" | "1d" | "1w" | "1mo";

interface CacheEntry {
  data: CandleData[];
  timestamp: number;
}

const API_TIMEOUT = 30000; // 30 seconds for NSE/BSE
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const MAX_RETRIES = 3;
const RETRY_DELAYS = [0, 2000, 4000, 8000]; // Exponential backoff: 0s, 2s, 4s, 8s

const LightweightChart = ({ symbol: initialSymbol = "RELIANCE", height = 600 }: LightweightChartProps) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const [symbol, setSymbol] = useState(initialSymbol);
  const [searchInput, setSearchInput] = useState(initialSymbol);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  const [currentAttempt, setCurrentAttempt] = useState(1);
  const [interval, setInterval] = useState<IntervalType>("1d");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const dataCacheRef = useRef<Map<string, CacheEntry>>(new Map());
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate time range based on interval
  const getTimeRange = useCallback((intervalType: IntervalType) => {
    const now = Math.floor(Date.now() / 1000);
    let period1: number;
    
    switch (intervalType) {
      case "1m":
      case "5m":
      case "15m":
      case "30m":
        period1 = now - (30 * 24 * 60 * 60); // 30 days
        break;
      case "1h":
        period1 = now - (90 * 24 * 60 * 60); // 90 days
        break;
      case "4h":
        period1 = now - (180 * 24 * 60 * 60); // 180 days
        break;
      case "1d":
        period1 = now - (365 * 24 * 60 * 60); // 1 year
        break;
      case "1w":
        period1 = now - (2 * 365 * 24 * 60 * 60); // 2 years
        break;
      case "1mo":
        period1 = now - (5 * 365 * 24 * 60 * 60); // 5 years
        break;
      default:
        period1 = now - (365 * 24 * 60 * 60);
    }
    
    return { period1, period2: now };
  }, []);

  // Fetch historical data from Yahoo Finance API with improved error handling
  const fetchChartData = useCallback(async (
    stockSymbol: string,
    intervalType: IntervalType = "1d",
    retryAttempt: number = 0
  ): Promise<CandleData[]> => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Check cache first
    const cacheKey = `${stockSymbol}-${intervalType}`;
    const cachedEntry = dataCacheRef.current.get(cacheKey);
    if (cachedEntry && (Date.now() - cachedEntry.timestamp) < CACHE_DURATION) {
      console.log(`[NSE/BSE API] Using cached data for ${cacheKey}`);
      return cachedEntry.data;
    }

    // Create new abort controller for this request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      setLoading(true);
      setError(null);
      setCurrentAttempt(retryAttempt + 1);
      
      // Format symbol for Yahoo Finance (NSE: RELIANCE.NS, BSE: RELIANCE.BO)
      const formattedSymbol = stockSymbol.includes(".") 
        ? stockSymbol.toUpperCase() 
        : `${stockSymbol.toUpperCase()}.NS`;
      
      // Calculate time range based on interval
      const { period1, period2 } = getTimeRange(intervalType);
      
      // Map interval to Yahoo Finance format
      const yahooInterval = intervalType === "1mo" ? "1mo" : intervalType;
      
      // Yahoo Finance API endpoint
      const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${formattedSymbol}?period1=${period1}&period2=${period2}&interval=${yahooInterval}`;
      
      console.log(`[NSE/BSE API] Fetching ${intervalType} data for symbol: ${formattedSymbol} (attempt ${retryAttempt + 1}/${MAX_RETRIES})`);
      
      // Try multiple CORS proxy services as fallback
      const proxies = [
        `https://api.allorigins.win/get?url=${encodeURIComponent(yahooUrl)}`,
        `https://corsproxy.io/?${encodeURIComponent(yahooUrl)}`,
        `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(yahooUrl)}`,
        yahooUrl, // Direct fetch as last resort
      ];
      
      let response: Response | null = null;
      let usedProxy = false;
      let lastError: Error | null = null;
      
      // Set timeout for the entire fetch operation (30 seconds for NSE/BSE)
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutRef.current = setTimeout(() => {
          reject(new Error("TIMEOUT"));
        }, API_TIMEOUT);
      });

      for (const url of proxies) {
        try {
          console.log(`[NSE/BSE API] Trying proxy: ${url.substring(0, 50)}...`);
          
          const fetchPromise = fetch(url, { 
            signal,
            headers: {
              'Accept': 'application/json',
            }
          });
          
          response = await Promise.race([fetchPromise, timeoutPromise]) as Response;
          
          console.log(`[NSE/BSE API] Response status: ${response.status} for ${url.substring(0, 50)}...`);
          
          if (response.ok) {
            usedProxy = url.includes('allorigins') || url.includes('corsproxy') || url.includes('codetabs');
            console.log(`[NSE/BSE API] Success with ${usedProxy ? 'proxy' : 'direct'} connection`);
            break;
          } else {
            console.warn(`[NSE/BSE API] Failed with status ${response.status}: ${response.statusText}`);
            lastError = new Error(`HTTP ${response.status}: ${response.statusText}`);
          }
        } catch (e) {
          if (e instanceof Error && e.message === "TIMEOUT") {
            console.error(`[NSE/BSE API] Request timeout after ${API_TIMEOUT/1000} seconds`);
            throw new Error("TIMEOUT_ERROR");
          }
          if (e instanceof Error && e.name === "AbortError") {
            console.log(`[NSE/BSE API] Request aborted`);
            throw e;
          }
          console.warn(`[NSE/BSE API] Proxy failed:`, e);
          lastError = e instanceof Error ? e : new Error(String(e));
          continue;
        }
      }
      
      if (!response || !response.ok) {
        if (lastError?.message === "TIMEOUT_ERROR" || lastError?.message === "TIMEOUT") {
          throw new Error("TIMEOUT_ERROR");
        }
        const statusCode = response?.status || "Unknown";
        const statusText = response?.statusText || "Network error";
        console.error(`[NSE/BSE API] All proxies failed. Last status: ${statusCode} ${statusText}`);
        
        if (statusCode === 404) {
          throw new Error(`INVALID_SYMBOL: Symbol "${stockSymbol}" not found. Try RELIANCE, TCS, or INFY`);
        } else if (statusCode >= 500) {
          throw new Error(`SERVER_ERROR: Stock data server error (${statusCode})`);
        } else {
          throw new Error(`NETWORK_ERROR: Cannot connect to stock data server (${statusCode})`);
        }
      }
      
      let data;
      try {
        if (usedProxy) {
          // Parse proxy response
          const proxyData = await response.json();
          if (proxyData.contents) {
            data = JSON.parse(proxyData.contents);
          } else if (proxyData.data) {
            data = proxyData.data;
          } else {
            data = proxyData;
          }
        } else {
          data = await response.json();
        }
        
        console.log(`[NSE/BSE API] Data received:`, {
          hasChart: !!data.chart,
          hasResult: !!data.chart?.result,
          resultCount: data.chart?.result?.length || 0
        });
      } catch (parseError) {
        console.error(`[NSE/BSE API] JSON parse error:`, parseError);
        throw new Error("INVALID_RESPONSE: Server returned invalid data format");
      }
      
      if (!data.chart || !data.chart.result || data.chart.result.length === 0) {
        console.error(`[NSE/BSE API] No data in response for symbol: ${stockSymbol}`);
        throw new Error(`INVALID_SYMBOL: This symbol data is unavailable. Try a different symbol.`);
      }
      
      const result = data.chart.result[0];
      const timestamps = result.timestamp;
      const quotes = result.indicators.quote[0];
      
      if (!timestamps || !quotes || timestamps.length === 0) {
        console.error(`[NSE/BSE API] Invalid data format - missing timestamps or quotes`);
        throw new Error("INVALID_RESPONSE: Invalid data format received from server");
      }
      
      const candles: CandleData[] = timestamps
        .map((timestamp: number, index: number) => ({
          time: timestamp,
          open: quotes.open[index],
          high: quotes.high[index],
          low: quotes.low[index],
          close: quotes.close[index],
          volume: quotes.volume[index] || 0,
        }))
        .filter((candle: CandleData) => 
          candle.open != null && 
          candle.high != null && 
          candle.low != null && 
          candle.close != null &&
          !isNaN(candle.open) &&
          !isNaN(candle.high) &&
          !isNaN(candle.low) &&
          !isNaN(candle.close)
        );
      
      if (candles.length === 0) {
        console.error(`[NSE/BSE API] No valid candle data after filtering`);
        throw new Error("INVALID_RESPONSE: No valid candle data found");
      }
      
      // Cache the data
      dataCacheRef.current.set(cacheKey, {
        data: candles,
        timestamp: Date.now()
      });
      
      console.log(`[NSE/BSE API] Successfully fetched ${candles.length} candles for ${stockSymbol} (${intervalType})`);
      setRetryCount(0);
      return candles;
    } catch (err) {
      console.error(`[NSE/BSE API] Error fetching chart data:`, err);
      
      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      // Determine error type and message
      let errorMessage: string;
      if (err instanceof Error) {
        if (err.message === "TIMEOUT_ERROR" || err.message.includes("TIMEOUT")) {
          errorMessage = "Request timeout - server not responding. Please try again in a few moments.";
        } else if (err.message.includes("INVALID_SYMBOL")) {
          errorMessage = err.message.replace("INVALID_SYMBOL: ", "");
        } else if (err.message.includes("NETWORK_ERROR")) {
          errorMessage = err.message.replace("NETWORK_ERROR: ", "");
        } else if (err.message.includes("SERVER_ERROR")) {
          errorMessage = err.message.replace("SERVER_ERROR: ", "");
        } else if (err.message.includes("INVALID_RESPONSE")) {
          errorMessage = err.message.replace("INVALID_RESPONSE: ", "");
        } else if (err.name === "AbortError") {
          errorMessage = "Request cancelled";
          throw err; // Don't retry aborted requests
        } else {
          errorMessage = `Failed to load chart data: ${err.message}`;
        }
      } else {
        errorMessage = "Failed to load chart data. Please try again.";
      }
      
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
      setIsRetrying(false);
    }
  }, [getTimeRange]);

  // Retry logic with exponential backoff
  const fetchWithRetry = useCallback(async (
    stockSymbol: string,
    intervalType: IntervalType = "1d"
  ) => {
    let attempt = 0;
    
    while (attempt <= MAX_RETRIES) {
      try {
        const data = await fetchChartData(stockSymbol, intervalType, attempt);
        return data;
      } catch (err) {
        attempt++;
        setRetryCount(attempt);
        
        if (attempt > MAX_RETRIES) {
          // All retries exhausted
          if (err instanceof Error) {
            if (err.message.includes("timeout") || err.message.includes("TIMEOUT")) {
              throw new Error("Data server not responding. Please try again in a few moments.");
            } else if (err.message.includes("unavailable")) {
              throw new Error("This symbol data is unavailable. Try a different symbol.");
            }
          }
          throw err;
        }
        
        // Show retrying message
        setIsRetrying(true);
        setError(`Loading NSE data... (attempt ${attempt}/${MAX_RETRIES})`);
        
        // Wait before retry (exponential backoff: 0s, 2s, 4s, 8s)
        const delay = RETRY_DELAYS[attempt] || 8000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }, [fetchChartData]);

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current || isInitialized) return;

    const container = chartContainerRef.current;
    let resizeHandler: (() => void) | null = null;
    let initTimeout: NodeJS.Timeout | null = null;
    
    // Function to initialize chart
    const initChart = () => {
      if (!container) return;
      
      // Check if container has dimensions and is visible
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        // Retry after a short delay if container not ready
        initTimeout = setTimeout(initChart, 100);
        return;
      }

      // Create chart
      let chart: IChartApi;
      try {
        chart = createChart(container, {
          layout: {
            background: { type: ColorType.Solid, color: "transparent" },
            textColor: "#d1d5db",
          },
          grid: {
            vertLines: { color: "#374151" },
            horzLines: { color: "#374151" },
          },
          width: container.clientWidth,
          height: height,
          timeScale: {
            timeVisible: true,
            secondsVisible: false,
            borderColor: "#374151",
          },
          rightPriceScale: {
            borderColor: "#374151",
          },
        });

        if (!chart) {
          throw new Error("Failed to create chart instance");
        }

        chartRef.current = chart;

        // Create candlestick series using v5 API
        const candlestickSeries = chart.addSeries(CandlestickSeries, {
          upColor: "#10b981",
          downColor: "#ef4444",
          borderVisible: false,
          wickUpColor: "#10b981",
          wickDownColor: "#ef4444",
        }) as ISeriesApi<"Candlestick">;

        seriesRef.current = candlestickSeries;
        setIsInitialized(true);

        // Handle resize
        resizeHandler = () => {
          if (container && chartRef.current) {
            chartRef.current.applyOptions({
              width: container.clientWidth,
              height: height,
            });
          }
        };

        window.addEventListener("resize", resizeHandler);

        // Load initial data with retry
        fetchWithRetry(symbol, interval)
          .then((data) => {
            if (seriesRef.current && data.length > 0) {
              const chartData = data.map((candle) => ({
                time: candle.time as UTCTimestamp,
                open: candle.open,
                high: candle.high,
                low: candle.low,
                close: candle.close,
              })) as SeriesDataItemTypeMap["Candlestick"][];
              seriesRef.current.setData(chartData);
              chartRef.current?.timeScale().fitContent();
              setError(null);
            }
          })
          .catch((err) => {
            const errorMsg = err instanceof Error ? err.message : "Failed to load chart data";
            setError(errorMsg);
          });
      } catch (chartError) {
        console.error("Error creating chart:", chartError);
        setError(
          chartError instanceof Error
            ? `Chart initialization failed: ${chartError.message}`
            : "Failed to initialize chart"
        );
        setIsInitialized(false);
      }
    };

    // Try immediate initialization
    initChart();

    return () => {
      if (initTimeout) clearTimeout(initTimeout);
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
        seriesRef.current = null;
        setIsInitialized(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update chart when symbol or interval changes (after initialization)
  useEffect(() => {
    if (!seriesRef.current || !chartRef.current || !isInitialized) return;

    // Clear cache for this symbol/interval when it changes
    const cacheKey = `${symbol}-${interval}`;
    dataCacheRef.current.delete(cacheKey);

    fetchWithRetry(symbol, interval)
      .then((data) => {
        if (data.length > 0 && seriesRef.current) {
          const chartData = data.map((candle) => ({
            time: candle.time as UTCTimestamp,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close,
          })) as SeriesDataItemTypeMap["Candlestick"][];
          seriesRef.current.setData(chartData);
          chartRef.current?.timeScale().fitContent();
          setError(null);
        }
      })
      .catch((err) => {
        const errorMsg = err instanceof Error ? err.message : "Failed to load chart data";
        setError(errorMsg);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol, interval, isInitialized]);

  // Update height when it changes
  useEffect(() => {
    if (chartRef.current && isInitialized) {
      chartRef.current.applyOptions({
        height: height,
      });
    }
  }, [height, isInitialized]);

  const handleSearch = useCallback(() => {
    // Cancel any pending debounced search
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }

    // Cancel any pending API request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (searchInput.trim()) {
      setSymbol(searchInput.trim());
      setRetryCount(0);
      setError(null);
      setCurrentAttempt(1);
      // Clear cache for the new symbol
      const cacheKey = `${searchInput.trim()}-${interval}`;
      dataCacheRef.current.delete(cacheKey);
    }
  }, [searchInput, interval]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleRetry = () => {
    setError(null);
    setRetryCount(0);
    setCurrentAttempt(1);
    // Clear cache to force fresh fetch
    const cacheKey = `${symbol}-${interval}`;
    dataCacheRef.current.delete(cacheKey);
    
    fetchWithRetry(symbol, interval)
      .then((data) => {
        if (seriesRef.current && data.length > 0) {
          const chartData = data.map((candle) => ({
            time: candle.time as UTCTimestamp,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close,
          })) as SeriesDataItemTypeMap["Candlestick"][];
          seriesRef.current.setData(chartData);
          chartRef.current?.timeScale().fitContent();
        }
      })
      .catch((err) => {
        const errorMsg = err instanceof Error ? err.message : "Failed to load chart data";
        setError(errorMsg);
      });
  };

  const handleIntervalChange = (newInterval: IntervalType) => {
    setInterval(newInterval);
    setError(null);
    setRetryCount(0);
    setCurrentAttempt(1);
  };

  const intervals: { label: string; value: IntervalType }[] = [
    { label: "1m", value: "1m" },
    { label: "5m", value: "5m" },
    { label: "15m", value: "15m" },
    { label: "30m", value: "30m" },
    { label: "1h", value: "1h" },
    { label: "4h", value: "4h" },
    { label: "D", value: "1d" },
    { label: "W", value: "1w" },
    { label: "M", value: "1mo" },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      {/* Symbol Search */}
      <div className="flex gap-2 flex-shrink-0 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter symbol (e.g., RELIANCE, TCS, INFY)"
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {isRetrying ? `Retrying... (${currentAttempt}/${MAX_RETRIES})` : "Loading..."}
            </>
          ) : (
            "Search"
          )}
        </Button>
      </div>

      {/* Interval Buttons */}
      <div className="flex gap-2 flex-wrap flex-shrink-0 mb-4">
        {intervals.map(({ label, value }) => (
          <Button
            key={value}
            variant={interval === value ? "default" : "outline"}
            size="sm"
            onClick={() => handleIntervalChange(value)}
            disabled={loading}
            className={interval === value ? "bg-primary text-primary-foreground" : ""}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Chart Container - Takes remaining space */}
      <div className="relative flex-1 min-h-0" id="india-chart-container">
        {loading && !isInitialized && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/50 rounded-lg z-10">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">
                {isRetrying 
                  ? `Loading NSE data... (attempt ${currentAttempt}/${MAX_RETRIES})` 
                  : "Loading chart data..."}
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 right-4 z-10 bg-destructive/90 text-destructive-foreground p-3 rounded-md text-sm">
            <p className="font-semibold mb-2">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRetry}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Retrying...
                </>
              ) : (
                "Retry"
              )}
            </Button>
          </div>
        )}
        <div 
          ref={chartContainerRef} 
          className="w-full h-full" 
          style={{ minHeight: "400px" }}
        />
      </div>

      {/* Symbol Info */}
      <div className="text-sm text-muted-foreground flex-shrink-0 mt-4">
        <p>
          Current Symbol: <span className="text-foreground font-semibold">{symbol}</span>
          {" • "}
          Interval: <span className="text-foreground font-semibold">{interval}</span>
        </p>
        <p className="text-xs mt-1">
          Tip: Use symbol name only (e.g., RELIANCE, TCS). For BSE stocks, add ".BO" suffix (e.g., RELIANCE.BO)
        </p>
      </div>
    </div>
  );
};

export default LightweightChart;
