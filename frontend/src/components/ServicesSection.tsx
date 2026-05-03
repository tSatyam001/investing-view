import { TrendingUp, Filter, LineChart, Bitcoin, Newspaper, Calculator, GraduationCap } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  { title: "IPO", icon: TrendingUp, route: "/ipo" },
  { title: "Screener", icon: Filter, route: "/screener" },
  { title: "Chart", icon: LineChart, route: "/chart" },
  { title: "Crypto", icon: Bitcoin, route: "/crypto" },
  { title: "News", icon: Newspaper, route:"https://market-pulse-main.vercel.app/"},
  { title: "Calci", icon: Calculator, route: "/calculators" },
  { title: "Varsity", icon: GraduationCap, route: "/varsity" },
];

const ServicesSection = () => {
  return (
    <section className="pb-8 bg-muted/30">
      {/* Services Header */}
      <div className="bg-primary/20 border-y border-primary/30 py-3 mb-8">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-xl text-foreground">Services:</h2>
        </div>
      </div>
      
      {/* Services Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              title={service.title} 
              icon={service.icon}
              delay={index * 100}
              route={service.route}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
