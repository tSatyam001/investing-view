import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LightweightChart from "@/components/LightweightChart";

const Chart = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("global");
  const [chartHeight, setChartHeight] = useState(600);

  useEffect(() => {
    const calculateHeight = () => {
      if (typeof window !== "undefined") {
        setChartHeight(Math.max(600, window.innerHeight - 300));
      }
    };
    
    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    return () => window.removeEventListener("resize", calculateHeight);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-display text-2xl text-foreground">
              InvestingView Chart
            </h1>
          </div>
          <p className="text-sm text-muted-foreground hidden sm:block">
            {activeTab === "global" 
              ? "Click symbol name to search stocks, crypto, or forex" 
              : "Search NSE/BSE Indian stocks"}
          </p>
        </div>
      </header>

      {/* <main className="container mx-auto px-4 py-6"> */}
      <main className="w-full px-6 py-6">

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4 bg-card border border-border/50">
            <TabsTrigger value="global" className="data-[state=active]:bg-primary/20">
              Global Markets
            </TabsTrigger>
            <TabsTrigger value="india" className="data-[state=active]:bg-primary/20">
              NSE / BSE (India)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="mt-0">
            {/* <div className="w-full h-[calc(100vh-200px)] rounded-xl overflow-hidden border border-border/50 bg-card"> */}
            <div className="w-full h-[80vh] rounded-xl overflow-hidden border border-border/50 bg-card">

              <iframe
                src="https://www.tradingview.com/widgetembed/?hideideas=1&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en#%7B%22symbol%22%3A%22NASDAQ%3AAAPL%22%2C%22frameElementId%22%3A%22tradingview_embed%22%2C%22interval%22%3A%22D%22%2C%22hide_side_toolbar%22%3A%220%22%2C%22allow_symbol_change%22%3A%221%22%2C%22save_image%22%3A%221%22%2C%22studies%22%3A%22%5B%5D%22%2C%22theme%22%3A%22dark%22%2C%22style%22%3A%221%22%2C%22timezone%22%3A%22Etc%2FUTC%22%2C%22withdateranges%22%3A%221%22%2C%22studies_overrides%22%3A%22%7B%7D%22%2C%22utm_source%22%3A%22www.tradingview.com%22%2C%22utm_medium%22%3A%22widget_new%22%2C%22utm_campaign%22%3A%22chart%22%2C%22utm_term%22%3A%22NASDAQ%3AAAPL%22%7D"
                title="TradingView Chart - Global"
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
                allow="clipboard-write"
              />
            </div>
          </TabsContent>

          <TabsContent value="india" className="mt-0 flex flex-col h-[calc(100vh-200px)] overflow-hidden">
            {/* <div className="w-full h-full flex flex-col rounded-xl border border-border/50 bg-card p-4 overflow-hidden"> */}
            <div className="w-full h-[100vh] rounded-xl overflow-hidden border border-border/50 bg-card">
              {activeTab === "india" && (
                <LightweightChart 
                  key="india-chart"
                  symbol="RELIANCE" 
                  height={chartHeight}
                />
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center flex-shrink-0">
              Powered by TradingView Lightweight Charts - No account login required
            </p>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Chart;
