import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Properties", to: "/properties" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-card"
          : "bg-transparent"
      }`}
    >
      {/* Top bar */}
      <div className={`transition-all duration-300 ${isScrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"}`}>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4 text-primary-foreground/80">
            <a href="mailto:info@primeestate.com" className="hidden sm:flex items-center gap-1 hover:text-accent transition-colors">
              info@primeestate.com
            </a>
            <a href="tel:+919700207105" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone className="w-3 h-3" /> +91 97002 07105
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Building2 className={`w-8 h-8 ${isScrolled ? "text-primary" : "text-primary-foreground"}`} />
            <div>
              <span className={`text-xl font-heading font-bold tracking-tight ${isScrolled ? "text-primary" : "text-primary-foreground"}`}>
                PRIME
              </span>
              <span className={`text-xl font-heading font-light ${isScrolled ? "text-accent" : "text-accent"}`}>
                ESTATE
              </span>
              <p className={`text-[10px] uppercase tracking-widest -mt-1 ${isScrolled ? "text-muted-foreground" : "text-primary-foreground/60"}`}>
                Your Home. Our Commitment.
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 ${
                  location.pathname === link.to
                    ? `${isScrolled ? "text-accent" : "text-accent"} after:w-full`
                    : `${isScrolled ? "text-foreground hover:text-primary" : "text-primary-foreground/90 hover:text-primary-foreground"} after:w-0 hover:after:w-full`
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <Button className="bg-accent text-accent-foreground hover:bg-coral-hover font-semibold px-6 shadow-lg hover:shadow-xl transition-all">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`lg:hidden p-2 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden bg-card ${
          isMobileOpen ? "max-h-96 border-b border-border" : "max-h-0"
        }`}
      >
        <div className="px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block py-2 text-sm font-medium transition-colors ${
                location.pathname === link.to ? "text-accent" : "text-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact">
            <Button className="w-full bg-accent text-accent-foreground hover:bg-coral-hover font-semibold mt-2">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
