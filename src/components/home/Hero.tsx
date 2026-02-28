import { useState } from "react";
import { Search, MapPin, Home, IndianRupee } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/images/hero-bg.jpg";
import { locations, propertyTypes, priceRanges } from "@/data/properties";

const Hero = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location && location !== "All Locations") params.set("location", location);
    if (type && type !== "All Types") params.set("type", type);
    if (price && price !== "Any Price") params.set("price", price);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Modern luxury building" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy-dark/50 to-navy-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-3xl mx-auto text-center mb-10 animate-fade-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6">
            Trusted Real Estate Consultants for{" "}
            <span className="text-accent">Transparent</span> Property Transactions
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Expert real estate consultants offering transparent, ethical property solutions with a focus on trust and performance.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="bg-card rounded-xl shadow-hero p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Location */}
              <div className="relative">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm text-foreground border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Property Type</label>
                <div className="relative">
                  <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm text-foreground border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                  >
                    {propertyTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Price Range</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <select
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm text-foreground border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                  >
                    {priceRanges.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button
                  onClick={handleSearch}
                  className="w-full bg-accent hover:bg-coral-hover text-accent-foreground font-semibold py-2.5 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Search className="w-4 h-4" />
                  Search Properties
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
