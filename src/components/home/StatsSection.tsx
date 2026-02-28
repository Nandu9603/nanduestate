import { Building2, Users, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building2, value: "550+", label: "Properties" },
  { icon: Users, value: "623+", label: "Happy Clients" },
  { icon: TrendingUp, value: "90%", label: "Trusted Results" },
];

const StatsSection = () => {
  return (
    <section className="bg-secondary py-16">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-foreground max-w-sm">
            Delivering Ethical Real Estate Solutions at Scale
          </h2>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="text-3xl font-heading font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
