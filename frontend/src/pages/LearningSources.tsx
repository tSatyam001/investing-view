import { GraduationCap, ExternalLink, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const sources = [
  {
    title: "Varsity by Zerodha",
    description:
      "India's largest free, in-depth investment & trading education resource by Zerodha.",
    url: "https://zerodha.com/varsity/",
    icon: GraduationCap,
  },
];

const LearningSources = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <div className="bg-primary/20 border-y border-primary/30 py-3 mb-8 -mx-4 px-4">
          <h1 className="font-display text-2xl text-foreground container mx-auto">
            Learning Sources:
          </h1>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {sources.map((src) => {
            const Icon = src.icon;
            return (
              <a
                key={src.title}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-2xl card-gradient border border-border/50 overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:border-primary/50 animate-pulse-glow p-5"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-display text-base md:text-lg text-foreground mb-1 group-hover:text-primary transition-colors leading-tight">
                    {src.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {src.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LearningSources;