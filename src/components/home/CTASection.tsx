import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ctaBg from "@/assets/images/cta-bg.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={ctaBg} alt="CTA background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/80" />
      </div>

      <div className="relative z-10 container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl ml-auto bg-primary/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Find Your Space, Live Your Vision
          </h2>
          <p className="text-primary-foreground/80 mb-8 leading-relaxed">
            Discover homes that match your lifestyle, values, and future. At Prime Estate, we help you make the right move with clarity, transparency, and expert support.
          </p>
          <Link to="/properties">
            <Button className="bg-accent hover:bg-coral-hover text-accent-foreground font-semibold px-8 shadow-lg">
              Explore Our Properties
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
