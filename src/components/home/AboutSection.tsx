import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import aboutImg from "@/assets/images/about-office.jpg";

const highlights = [
  "Trusted real estate consultants with years of industry experience.",
  "Transparent and ethical property transactions every step of the way.",
  "Specialized in property buying, selling, and management.",
  "Client-first approach with personalized real estate solutions.",
];

const AboutSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-hero">
              <img src={aboutImg} alt="Our office" className="w-full h-80 lg:h-[480px] object-cover" />
            </div>
            {/* Stats badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-primary text-primary-foreground rounded-2xl p-6 shadow-hero">
              <p className="text-4xl font-heading font-bold text-accent">27+</p>
              <p className="text-xs uppercase tracking-widest mt-1">Completed Projects</p>
            </div>
          </div>

          {/* Content side */}
          <div>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground leading-tight mb-6">
              Your Trusted Partner in Every Property Journey
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              <strong className="text-foreground">Prime Estate Property Management Pvt. Ltd.</strong> offers trusted,
              transparent, and ethical real estate services. We specialize in property
              buying, selling, and management with integrity, expert guidance, and a
              client-first approach for long-term value and success.
            </p>
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about">
              <Button className="bg-primary text-primary-foreground hover:bg-navy-light font-semibold px-8">
                More About Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
