import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Bed, Bath, Maximize, Phone, Mail, ChevronLeft, ChevronRight, Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/common/PropertyCard";
import { properties } from "@/data/properties";
import { toast } from "sonner";

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });

  if (!property) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground">Property not found</h1>
          <Link to="/properties" className="text-accent hover:underline mt-4 inline-block">← Back to Properties</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const similar = properties.filter((p) => p.id !== property.id && p.type === property.type).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    toast.success("Inquiry submitted successfully! Our agent will contact you shortly.");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % property.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="bg-primary pt-28 pb-8">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/properties" className="inline-flex items-center gap-1 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Properties
          </Link>
          <h1 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground">{property.title}</h1>
          <div className="flex items-center gap-2 mt-2 text-primary-foreground/70 text-sm">
            <MapPin className="w-4 h-4 text-accent" />
            {property.location}
          </div>
        </div>
      </div>

      <div className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 lg:h-[450px]">
                <img src={property.images[currentImage]} alt={property.title} className="w-full h-full object-cover" />
                {property.images.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors">
                      <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>
                    <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors">
                      <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {property.images.map((_, i) => (
                    <button key={i} onClick={() => setCurrentImage(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentImage ? "bg-accent" : "bg-card/50"}`} />
                  ))}
                </div>
              </div>

              {/* Price & features */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <p className="text-3xl font-heading font-bold text-accent">{property.price}</p>
                  <span className="bg-primary/10 text-primary text-sm font-medium px-4 py-1 rounded-full">{property.category}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { icon: Bed, value: `${property.beds} Beds`, label: "Bedrooms" },
                    { icon: Bath, value: `${property.baths} Baths`, label: "Bathrooms" },
                    { icon: Maximize, value: property.area, label: "Area" },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary rounded-lg p-4">
                      <item.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                      <p className="font-semibold text-foreground text-sm">{item.value}</p>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <h3 className="font-heading font-bold text-foreground mb-4">Contact Agent</h3>
                <div className="space-y-3 mb-6">
                  <p className="font-semibold text-foreground">{property.agent.name}</p>
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                    <Phone className="w-4 h-4" /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                    <Mail className="w-4 h-4" /> {property.agent.email}
                  </a>
                </div>

                <Button className="w-full bg-accent hover:bg-coral-hover text-accent-foreground font-semibold mb-3">
                  <Download className="w-4 h-4 mr-2" /> Download Brochure
                </Button>
              </div>

              {/* Inquiry Form */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <h3 className="font-heading font-bold text-foreground mb-4">Send Inquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none"
                    required
                    maxLength={100}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none"
                    required
                    maxLength={15}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none"
                    maxLength={255}
                  />
                  <textarea
                    placeholder="Message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-secondary rounded-lg text-sm border-0 focus:ring-2 focus:ring-primary outline-none resize-none"
                    maxLength={1000}
                  />
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-navy-light font-semibold">
                    Submit Inquiry
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Similar Properties */}
          {similar.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-8">Similar Properties</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similar.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetails;
