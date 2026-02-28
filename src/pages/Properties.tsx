import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, MapPin, Home, IndianRupee, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/common/PropertyCard";
import { properties, locations, propertyTypes, priceRanges } from "@/data/properties";

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [price, setPrice] = useState(searchParams.get("price") || "");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (location && location !== "All Locations" && !p.location.includes(location)) return false;
      if (type && type !== "All Types") {
        if (type === "residential" || type === "commercial" || type === "industrial") {
          if (p.type !== type) return false;
        } else if (p.category !== type) return false;
      }
      if (price && price !== "Any Price") {
        if (price === "Under ₹1 Cr" && p.priceNum >= 10000000) return false;
        if (price === "₹1 Cr - ₹2 Cr" && (p.priceNum < 10000000 || p.priceNum > 20000000)) return false;
        if (price === "₹2 Cr - ₹3 Cr" && (p.priceNum < 20000000 || p.priceNum > 30000000)) return false;
        if (price === "Above ₹3 Cr" && p.priceNum <= 30000000) return false;
      }
      if (searchTerm && !p.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });
  }, [location, type, price, searchTerm]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-primary pt-28 pb-12">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-2">Our Properties</h1>
          <p className="text-primary-foreground/70">Find your dream property from our curated collection</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border-b border-border sticky top-16 lg:top-20 z-40">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 mb-3 lg:hidden">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="p-2 bg-secondary rounded-lg">
              <SlidersHorizontal className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 ${showFilters ? "block" : "hidden lg:grid"}`}>
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer">
                {locations.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer">
                {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select value={price} onChange={(e) => setPrice(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer">
                {priceRanges.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <button
              onClick={() => { setLocation(""); setType(""); setPrice(""); setSearchTerm(""); }}
              className="py-2.5 text-sm font-medium text-accent hover:text-coral-hover transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="section-padding bg-background">
        <div className="container-max mx-auto">
          <p className="text-sm text-muted-foreground mb-6">{filtered.length} properties found</p>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl font-heading font-semibold text-foreground mb-2">No properties found</p>
              <p className="text-muted-foreground">Try adjusting your filters to find more properties.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Properties;
