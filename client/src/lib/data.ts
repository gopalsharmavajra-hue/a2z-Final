import {
  Calendar,
  Clock,
  Check,
  Star,
  Play,
  ArrowUpRight,
  HelpCircle,
  ChevronDown,
  Phone,
  MapPin,
  Mail,
  Award,
  ThumbsUp,
  Layers,
  PenTool,
  Home,
  Briefcase,
  Box,
  Hammer,
  Palette,
} from "lucide-react";

export const businessInfo = {
  name: "A to Z Home Décor & Home Solution",
  tagline: "Modern Interiors Designed for Better Living",
  phone: "+91 81094 00689",
  email: "atozhomedecorsolution@gmail.com",
  address:
    "Shop No 17, First Floor, Gaur City Plaza, Gaur City 1, Greater Noida West, 201306 (Serving Indore & NCR)",
  mapsLink: "https://maps.google.com/?q=Gaur+City+Plaza+Greater+Noida",
  social: {
    instagram:
      "https://www.instagram.com/atozhomedecorhomesolution?igsh=ZDcyMmg5OHFpZDJ1",
    facebook: "https://www.facebook.com/profile.php?id=61585291226091",
    whatsapp: "https://wa.me/+918109400689",
  },
  stats: [
    { label: "Years Experience", value: "10+" },
    { label: "Projects Completed", value: "500+" },
    { label: "Happy Clients", value: "450+" },
    { label: "Team Members", value: "25+" },
  ],
};

export const companyOverview = {
  description:
    "At A to Z Home Décor, we believe your space should tell your story. As the Best Interior Designer in Indore and NCR, with over a decade of experience, we transform residential and commercial properties into stunning, functional environments. From concept to completion, we deliver premium interior solutions tailored to your unique lifestyle and needs.",
  features: [
    {
      title: "Experience",
      icon: Award,
      description: "10+ years of excellence in Indore",
    },
    {
      title: "Quality",
      icon: ThumbsUp,
      description: "Premium materials & finish",
    },
    {
      title: "End-to-End",
      icon: Layers,
      description: "Complete project management",
    },
    {
      title: "Custom Designs",
      icon: PenTool,
      description: "Tailored to your style",
    },
  ],
};

export const services = [
  {
    id: "residential",
    title: "Residential Interior Designing",
    description: "Creating dream homes in Indore that reflect your personality.",
    features: [
      "Living Room Design",
      "Bedroom Interiors",
      "Dining Area",
      "Study Room",
      "Kids Room Decor",
      "Modular Kitchens",
    ],
    icon: Home,
  },
  {
    id: "commercial",
    title: "Commercial Interiors",
    description: "Productive and stylish workspaces for modern businesses in Indore.",
    features: [
      "Office Interiors",
      "Workstations",
      "Meeting Rooms",
      "Open Workspaces",
      "Storage Systems",
    ],
    icon: Briefcase,
  },
  {
    id: "3d-visualization",
    title: "3D Visualization",
    description:
      "See your space before we build it with photorealistic 3D renders.",
    features: ["3D Renders", "Walkthroughs", "Graphics Motion"],
    icon: Box,
  },
  {
    id: "renovation",
    title: "Renovation Services",
    description: "Breathe new life into your existing spaces with expert renovation.",
    features: [
      "Civil Work Changes",
      "Electrical Upgrades",
      "Plumbing Services",
      "False Ceilings",
      "Flooring Installation",
      "Wall Treatments",
    ],
    icon: Hammer,
  },
  {
    id: "decor",
    title: "Décor & Enhancements",
    description: "The finishing touches that make a house a home.",
    features: ["Texture Paint", "Mirrors", "Wallpapers", "Lighting Solutions"],
    icon: Palette,
  },
];

export const portfolioCategories = [
  "All",
  "Residential",
  "Commercial",
  "Renovation",
  "3D Visualization",
];

export const featuredProjects = [
  {
    id: 1,
    title: "Modern Minimalist Apartment in Indore",
    category: "Residential",
    summary:
      "A clean, open-concept living space with warm wood accents and neutral tones.",
    imageKey: "living",
  },
  {
    id: 2,
    title: "Luxury Villa Renovation",
    category: "Renovation",
    summary:
      "Complete transformation of a 5-bedroom villa with premium finishes.",
    imageKey: "hero",
  },
  {
    id: 3,
    title: "Tech Startup Hub",
    category: "Commercial",
    summary: "Ergonomic and collaborative workspace design for a modern office.",
    imageKey: "office",
  },
  {
    id: 4,
    title: "Modular Kitchen Upgrade",
    category: "Residential",
    summary: "Sleek, high-gloss finish modular kitchen with smart storage.",
    imageKey: "kitchen",
  },
  {
    id: 5,
    title: "Master Bedroom Retreat",
    category: "Residential",
    summary: "Serene bedroom design with custom wardrobe and lighting.",
    imageKey: "bedroom",
  },
  {
    id: 6,
    title: "3D Architectural Walkthrough",
    category: "3D Visualization",
    summary: "Photorealistic rendering for a proposed commercial complex.",
    imageKey: "render",
  },
];

export const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Homeowner",
    projectType: "Full Home Interior",
    rating: 5,
    text: "Absolutely delighted with the work! The team at A to Z transformed our living room into a masterpiece. Best interior designer in Indore for sure.",
  },
  {
    name: "Priya Patel",
    role: "Director",
    projectType: "Office Renovation",
    rating: 5,
    text: "Their 3D visualization service was a game changer. I could see exactly how my office would look before spending a dime on materials. Saved me so much time.",
  },
  {
    name: "Amit Verma",
    role: "Homeowner",
    projectType: "Modular Kitchen",
    rating: 4.8,
    text: "Great quality materials and finish. The modular kitchen they designed is not only beautiful but extremely functional. Highly recommend!",
  },
  {
    name: "Sneha Gupta",
    role: "Architect",
    projectType: "3D Rendering",
    rating: 5,
    text: "As an architect, I rely on precision. A to Z delivered high-quality 3D renders that helped my clients visualize the final outcome perfectly.",
  },
];

export const workflowSteps = [
  { title: "Consultation", description: "Understanding needs & budget" },
  { title: "Site Visit", description: "Measurements & analysis" },
  { title: "Concept & Design", description: "Layouts & moodboards" },
  { title: "3D Visualization", description: "Photorealistic renders" },
  { title: "Material Finalization", description: "Selection of finishes" },
  { title: "Execution", description: "Construction & installation" },
  { title: "Quality Check", description: "Final inspection" },
  { title: "Handover", description: "Key delivery" },
];

export const galleryImages = [
  { src: "living", alt: "Modern Living Room Design Indore" },
  { src: "kitchen", alt: "Modular Kitchen Design Indore" },
  { src: "bedroom", alt: "Master Bedroom Interior" },
  { src: "office", alt: "Corporate Office Interior" },
  { src: "dining", alt: "Luxury Dining Area" },
  { src: "wallArt", alt: "Wall Decor and Art" },
  { src: "hero", alt: "Luxury Interior Design" },
  { src: "render", alt: "3D Interior Visualization" },
];
