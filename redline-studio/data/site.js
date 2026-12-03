import { PenTool, Code2, Layers, Megaphone } from "lucide-react";

export const site = {
  name: "Redline Studio",
  tagline: "We design and build brands that people remember.",
  email: "vijith.senthilvel@gmail.com",
  phone: "+91 72004 29003",
  phoneHref: "tel:+917200429003",
  address: "12 Design Street, Chennai, Tamil Nadu, India",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  { icon: PenTool, title: "UI/UX Design", description: "Research-led interfaces that are simple to use and hard to forget.",
    points: ["User research and journey mapping", "Wireframes and clickable prototypes", "Design systems and handoff"] },
  { icon: Code2, title: "Web Development", description: "Fast, accessible websites and web apps built with Next.js.",
    points: ["Next.js and React builds", "CMS and API integration", "Performance and SEO tuning"] },
  { icon: Layers, title: "Branding", description: "Logos, colour and type that give your company a clear voice.",
    points: ["Logo and visual identity", "Brand guidelines", "Packaging and print collateral"] },
  { icon: Megaphone, title: "Digital Marketing", description: "Campaigns that bring the right customers to your door.",
    points: ["Social and content strategy", "Paid ads and landing pages", "Analytics and monthly reporting"] },
];

export const categories = ["All", "Branding", "Web", "UI/UX", "Marketing"];

export const projects = [
  { slug: "northwind", title: "Northwind Coffee", category: "Branding", year: 2025, bg: "linear-gradient(135deg,#E61E32,#000)" },
  { slug: "pulse", title: "Pulse Fitness App", category: "UI/UX", year: 2025, bg: "linear-gradient(160deg,#1a1a1a,#E61E32 140%)" },
  { slug: "atlas", title: "Atlas Logistics", category: "Web", year: 2024, bg: "linear-gradient(135deg,#B3B3B3,#2a2a2a)" },
  { slug: "luma", title: "Luma Skincare", category: "Marketing", year: 2024, bg: "linear-gradient(135deg,#fff,#B3B3B3)" },
  { slug: "vertex", title: "Vertex Bank Dashboard", category: "UI/UX", year: 2024, bg: "linear-gradient(200deg,#000,#E61E32 120%)" },
  { slug: "orbit", title: "Orbit Learning Platform", category: "Web", year: 2023, bg: "linear-gradient(135deg,#2a2a2a,#B3B3B3)" },
];

export const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "8", label: "Years in business" },
  { value: "60+", label: "Happy clients" },
  { value: "14", label: "Industry awards" },
];

export const process = [
  { title: "Discover", text: "We learn your business, audience and goals in a short workshop." },
  { title: "Design", text: "We turn the plan into wireframes, then polished visuals you can react to." },
  { title: "Build", text: "We develop, test and refine until it works on every device." },
  { title: "Launch", text: "We ship, measure and keep improving with you." },
];

export const team = [
  { name: "Aarav Menon", role: "Founder and Creative Director" },
  { name: "Priya Raman", role: "Lead UI/UX Designer" },
  { name: "Karthik Iyer", role: "Senior Frontend Engineer" },
  { name: "Sara Thomas", role: "Marketing Strategist" },
];

export const testimonials = [
  { quote: "Redline rebuilt our site in six weeks and our enquiries doubled.", name: "Meera S.", company: "Atlas Logistics" },
  { quote: "They understood our brand better than we did. The new identity just works.", name: "Daniel R.", company: "Northwind Coffee" },
  { quote: "Clear communication, sharp design and on time. Easy to recommend.", name: "Anita K.", company: "Luma Skincare" },
];
