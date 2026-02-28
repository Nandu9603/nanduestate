import { Link } from "react-router-dom";
import residentialImg from "@/assets/images/residential.jpg";
import commercialImg from "@/assets/images/commercial.jpg";
import industrialImg from "@/assets/images/industrial.jpg";

const categories = [
  { title: "Residential Properties", image: residentialImg, link: "/properties?type=residential" },
  { title: "Commercial Properties", image: commercialImg, link: "/properties?type=commercial" },
  { title: "Industrial Properties", image: industrialImg, link: "/properties?type=industrial" },
];

const PropertyCategories = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-max mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Explore</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Property Categories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="group relative rounded-2xl overflow-hidden h-72 shadow-card hover:shadow-card-hover transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-heading font-bold text-primary-foreground mb-2">{cat.title}</h3>
                <span className="text-xs uppercase tracking-widest text-primary-foreground/70 group-hover:text-accent transition-colors">
                  View Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
