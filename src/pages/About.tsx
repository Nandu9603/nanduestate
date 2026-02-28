import { Check, Target, Eye, Heart } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import aboutImg from "@/assets/images/about-office.jpg";
import heroBg from "@/assets/images/hero-bg.jpg";

const values = [
  { icon: Target, title: "Our Mission", description: "To provide transparent, ethical, and client-focused real estate services that build lasting relationships and deliver exceptional value." },
  { icon: Eye, title: "Our Vision", description: "To become the most trusted name in real estate consultancy, known for integrity, expertise, and commitment to client success." },
  { icon: Heart, title: "Our Values", description: "Transparency, integrity, client-first approach, ethical practices, and continuous improvement drive everything we do." },
];

const team = [
  { name: "Rajesh Kumar", role: "Founder & CEO", initials: "RK" },
  { name: "Priya Sharma", role: "Head of Sales", initials: "PS" },
  { name: "Vikram Reddy", role: "Senior Consultant", initials: "VR" },
  { name: "Anita Menon", role: "Property Manager", initials: "AM" },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative bg-primary pt-28 pb-16">
        <div className="absolute inset-0 opacity-10">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative container-max mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">About Prime Estate</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">Your trusted partner in every property journey since 2010.</p>
        </div>
      </div>

      {/* About Content */}
      <section className="section-padding bg-card">
        <div className="container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Building Trust, One Property at a Time</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Prime Estate Property Management Pvt. Ltd. has been at the forefront of Hyderabad's real estate market for over a decade. We specialize in property buying, selling, and management with integrity, expert guidance, and a client-first approach.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our team of experienced professionals is dedicated to helping you find the perfect property that matches your needs, budget, and lifestyle. With a track record of 550+ successful transactions, we are your trusted partner in every property journey.
              </p>
              <ul className="space-y-3">
                {["15+ years of industry experience", "550+ properties successfully transacted", "623+ satisfied clients across Hyderabad", "Dedicated team of certified professionals"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-hero">
              <img src={aboutImg} alt="Our office" className="w-full h-80 lg:h-[400px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Foundation</p>
            <h2 className="text-3xl font-heading font-bold text-foreground">Mission, Vision & Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card rounded-xl p-8 shadow-card text-center hover:shadow-card-hover transition-all">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-card">
        <div className="container-max mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Team</p>
            <h2 className="text-3xl font-heading font-bold text-foreground">Meet the Experts</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="w-24 h-24 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                  <span className="text-2xl font-heading font-bold text-primary-foreground">{member.initials}</span>
                </div>
                <h3 className="font-heading font-bold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
