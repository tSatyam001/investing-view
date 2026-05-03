import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const IPO = () => {
  useEffect(() => {
    // Load Trendlyne widget script
    const script = document.createElement("script");
    script.src = "https://cdn-static.trendlyne.com/static/js/webwidgets/tl-widgets.js";
    script.async = true;
    script.charset = "utf-8";
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 xl:px-8">
          <h1 className="font-display text-3xl text-foreground mb-6">IPO</h1>
          <div className="ipo-widget-shell rounded-2xl border border-border bg-card p-2 sm:p-4 lg:p-6 overflow-hidden">
            <blockquote
              className="trendlyne-widgets block w-full"
              data-get-url="https://trendlyne.com/web-widget/ipo-widget/Poppins/?activeCol=006AFF&linksCol=006CFF&primary=202020&secondary=666666&positive=00a25b&negative=ff4e54"
              data-theme="light"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default IPO;
