import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PropertyCard from "@/components/common/PropertyCard";
import { properties } from "@/data/properties";

const FeaturedProperties = () => {
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="section-padding bg-background">
      <div className="container-max mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Featured</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Handpicked Properties for You
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our curated selection of premium properties across Hyderabad's most sought-after locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/properties">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8">
              View All Properties
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
