import property1 from "@/assets/images/property-1.jpg";
import property2 from "@/assets/images/property-2.jpg";
import property3 from "@/assets/images/property-3.jpg";
import property4 from "@/assets/images/property-4.jpg";
import property5 from "@/assets/images/property-5.jpg";
import property6 from "@/assets/images/property-6.jpg";

export interface Property {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  location: string;
  type: "residential" | "commercial" | "industrial";
  beds: number;
  baths: number;
  area: string;
  description: string;
  image: string;
  images: string[];
  featured: boolean;
  category: string;
  agent: {
    name: string;
    phone: string;
    email: string;
  };
  amenities: string[];
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Prestige Beverly Hills",
    price: "₹1.85 Cr",
    priceNum: 18500000,
    location: "Kokapet, Hyderabad",
    type: "residential",
    beds: 3,
    baths: 3,
    area: "2,450 sq.ft",
    description: "Premium 3BHK apartment with world-class amenities, swimming pool, clubhouse, and panoramic city views. Gated community with 24/7 security.",
    image: property1,
    images: [property1, property2, property3],
    featured: true,
    category: "Apartment",
    agent: { name: "Rahul Sharma", phone: "+91 97002 07105", email: "rahul@primeestate.com" },
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "Children's Play Area", "24/7 Security", "Power Backup"],
  },
  {
    id: "2",
    title: "Auro Realty - The Pearl",
    price: "₹2.40 Cr",
    priceNum: 24000000,
    location: "Hi-Tech City, Hyderabad",
    type: "residential",
    beds: 4,
    baths: 4,
    area: "3,200 sq.ft",
    description: "Luxury 4BHK villa with private garden, modern architecture, and premium finishes throughout. Located in the heart of the IT corridor.",
    image: property2,
    images: [property2, property1, property5],
    featured: true,
    category: "Villa",
    agent: { name: "Priya Reddy", phone: "+91 97002 07106", email: "priya@primeestate.com" },
    amenities: ["Private Garden", "Modular Kitchen", "Home Theater", "Servant Quarter", "Vastu Compliant", "Covered Parking"],
  },
  {
    id: "3",
    title: "Prestige Clairemont",
    price: "₹1.25 Cr",
    priceNum: 12500000,
    location: "Kokapet, Hyderabad",
    type: "residential",
    beds: 2,
    baths: 2,
    area: "1,650 sq.ft",
    description: "Elegant 2BHK high-rise apartment with stunning skyline views, state-of-the-art fitness center, and rooftop lounge.",
    image: property3,
    images: [property3, property4, property1],
    featured: true,
    category: "Apartment",
    agent: { name: "Vikram Das", phone: "+91 97002 07107", email: "vikram@primeestate.com" },
    amenities: ["Rooftop Lounge", "Fitness Center", "Concierge", "EV Charging", "Jogging Track", "Landscape Garden"],
  },
  {
    id: "4",
    title: "Auro Realty - The Regent",
    price: "₹95 Lakh",
    priceNum: 9500000,
    location: "Kondapur, Hyderabad",
    type: "residential",
    beds: 2,
    baths: 2,
    area: "1,350 sq.ft",
    description: "Modern townhouse in a vibrant neighborhood with excellent connectivity, shopping centers, and schools nearby.",
    image: property4,
    images: [property4, property3, property6],
    featured: false,
    category: "Townhouse",
    agent: { name: "Anita Menon", phone: "+91 97002 07108", email: "anita@primeestate.com" },
    amenities: ["Covered Parking", "Rain Water Harvesting", "Intercom", "CCTV Surveillance", "Fire Safety", "Piped Gas"],
  },
  {
    id: "5",
    title: "DSR Altitude",
    price: "₹3.10 Cr",
    priceNum: 31000000,
    location: "Osman Sagar, Hyderabad",
    type: "residential",
    beds: 4,
    baths: 5,
    area: "4,100 sq.ft",
    description: "Ultra-luxury penthouse with private terrace, infinity pool access, smart home automation, and breathtaking lake views.",
    image: property5,
    images: [property5, property2, property1],
    featured: true,
    category: "Penthouse",
    agent: { name: "Karthik Iyer", phone: "+91 97002 07109", email: "karthik@primeestate.com" },
    amenities: ["Private Terrace", "Infinity Pool", "Smart Home", "Wine Cellar", "Private Elevator", "Helipad Access"],
  },
  {
    id: "6",
    title: "DSR SkyMarq",
    price: "₹78 Lakh",
    priceNum: 7800000,
    location: "Financial District, Hyderabad",
    type: "residential",
    beds: 3,
    baths: 2,
    area: "1,800 sq.ft",
    description: "Spacious family home in a well-established community with excellent schools, parks, and healthcare facilities.",
    image: property6,
    images: [property6, property4, property3],
    featured: false,
    category: "Independent House",
    agent: { name: "Deepa Nair", phone: "+91 97002 07110", email: "deepa@primeestate.com" },
    amenities: ["Garden", "Garage", "Modular Kitchen", "Study Room", "Terrace", "Solar Panels"],
  },
];

export const locations = ["All Locations", "Kokapet", "Hi-Tech City", "Kondapur", "Osman Sagar", "Financial District", "Gachibowli", "Madhapur"];
export const propertyTypes = ["All Types", "Apartment", "Villa", "Townhouse", "Penthouse", "Independent House"];
export const priceRanges = ["Any Price", "Under ₹1 Cr", "₹1 Cr - ₹2 Cr", "₹2 Cr - ₹3 Cr", "Above ₹3 Cr"];
