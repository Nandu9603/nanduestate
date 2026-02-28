import { Link } from "react-router-dom";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {property.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-primary/90 text-primary-foreground text-sm font-bold px-3 py-1 rounded-full">
            {property.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span>{property.location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 pb-4 border-b border-border">
          <span className="flex items-center gap-1">
            <Bed className="w-4 h-4" /> {property.beds} Beds
          </span>
          <span className="flex items-center gap-1">
            <Bath className="w-4 h-4" /> {property.baths} Baths
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="w-4 h-4" /> {property.area}
          </span>
        </div>

        <Link to={`/property/${property.id}`}>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-navy-light font-semibold text-sm">
            More Detail
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
