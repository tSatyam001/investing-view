import heroBackground from "@/assets/hero-cosmic2.png";
import astronaut from "@/assets/astronaut-vehicle.png";

const HeroSection = () => {
  return (
    <section className="theme-dark relative min-h-[100vh] flex items-center overflow-hidden bg-background">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 flex items-center justify-between pt-24 pb-8">
        <div className="max-w-md">
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl leading-relaxed text-foreground/80">
            <span className="block">Investing View</span>
            <span className="block text-accent text-glow">Empowering</span>
            <span className="block">Retail</span>
            <span className="block">Investors</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center justify-center animate-float">
         
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
