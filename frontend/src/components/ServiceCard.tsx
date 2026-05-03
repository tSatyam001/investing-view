import { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  icon: LucideIcon;
  delay?: number;
  route?: string;
}

const ServiceCard = ({ title, icon: Icon, delay = 0, route }: ServiceCardProps) => {
  const navigate = useNavigate();

  // const handleClick = () => {
  //   if (route) {
  //     navigate(route);
  //   }

  // };

  const handleClick = () => {
  if (!route) return;

  if (route.startsWith("http")) {
    window.open(route, "_hello");
  } else {
    navigate(route);
  }
};

  return (
    <div 
      className="group relative aspect-square rounded-2xl card-gradient border border-border/50 overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:border-primary/50 animate-pulse-glow"
      style={{ animationDelay: `${delay}ms` }}
      onClick={handleClick}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Icon background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center p-6">
        <Icon className="w-12 h-12 text-muted-foreground/50 mb-4 group-hover:text-primary transition-colors duration-300" />
        <h3 className="font-display text-lg text-foreground/70 group-hover:text-foreground transition-colors duration-300">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default ServiceCard;
