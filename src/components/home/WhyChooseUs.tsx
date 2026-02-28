import { Shield, TrendingUp, Users, Building } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Integrity-Driven Approach",
    description: "Honest, ethical, transparent real estate transactions.",
  },
  {
    icon: TrendingUp,
    title: "Expert Real Estate Guidance",
    description: "Experienced. Strategic. Accurate. Smart property guidance.",
  },
  {
    icon: Users,
    title: "Client-Centric Service",
    description: "Tailored solutions for buyers, sellers, investors.",
  },
  {
    icon: Building,
    title: "End-to-End Property Solutions",
    description: "Search to support, complete property management.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-max mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
            Expert Property Solutions, Built on Trust
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            At Prime Estate, we don't just handle property — we build lasting trust through our values and service excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background rounded-xl p-6 border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
