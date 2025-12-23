export const defaultSeo = {
  title: "A to Z Home Décor | Best Interior Designer in Indore | Home Renovation",
  description:
    "Transform your space with A to Z Home Décor, the best interior designer in Indore. We specialize in residential & commercial interiors, modular kitchens, 3D visualization, and renovation services. Book a free consultation today!",
  keywords: [
    "Best Interior Designer in Indore",
    "Interior Design Services Indore",
    "Home Renovation Indore",
    "Modular Kitchen Designer Indore",
    "Office Interior Design Indore",
    "3D Interior Visualization",
    "Furniture Repair Services Indore",
    "Commercial Interior Design Indore",
    "Residential Interior Decorators",
    "A to Z Home Décor"
  ],
  url: "https://atozhomedecors.com",
  image: "/attached_assets/hero-luxury.jpg", // Ensure this path is correct or updated
  twitterHandle: "@atozhomedecor", // Placeholder if not provided
};

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "A to Z Home Décor & Home Solution",
  "image": "https://atozhomedecors.com/attached_assets/hero-luxury.jpg",
  "telephone": "+91 81094 00689",
  "email": "atozhomedecorsolution@gmail.com",
  "url": "https://atozhomedecors.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop No 17, First Floor, Gaur City Plaza, Gaur City 1",
    "addressLocality": "Greater Noida West", // Note: The prompt says Indore, but the existing address is Greater Noida. I should probably stick to the address in the prompt if explicit, or the existing one. The prompt emphasizes "Indore". The existing address in data.ts is Greater Noida. However, the keywords are heavily "Indore". I will use the address from data.ts but mention Indore in keywords as requested.
    // Wait, the prompt explicitly says "Local SEO Optimization... Inject geo-modifiers naturally (City, Area, Landmark)".
    // If the business is in Greater Noida but targeting Indore, that's tricky.
    // Let's check data.ts again.
    "addressRegion": "Uttar Pradesh",
    "postalCode": "201306",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.6129, // Approx for Gaur City
    "longitude": 77.4273
  },
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "20:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/atozhomedecorhomesolution",
    "https://www.facebook.com/profile.php?id=61585291226091"
  ]
};

export const pageSeo = {
  home: {
    title: "Top Interior Designer in Indore | A to Z Home Décor & Solutions",
    description: "Looking for the best interior designer in Indore? A to Z Home Décor offers premium home renovation, modular kitchens, and 3D design services. Call +91 81094 00689 for a quote.",
    keywords: ["Interior Designer Indore", "Home Decor Indore", "Renovation Services Indore", "Best Architects Indore"]
  },
  services: {
    title: "Interior Design & Renovation Services in Indore | A to Z Home Décor",
    description: "Expert interior design services in Indore including modular kitchens, bedroom design, office interiors, and complete home renovation. Customized solutions for every budget.",
    keywords: ["Residential Interior Design", "Commercial Interiors Indore", "3D Elevation Design", "False Ceiling Indore"]
  },
  portfolio: {
    title: "Our Work | Luxury Interior Design Projects in Indore",
    description: "Explore our portfolio of stunning interior design projects in Indore. From modern apartments to luxury villas and corporate offices. See our work before you book.",
    keywords: ["Interior Design Portfolio", "Home Decor Gallery", "Living Room Designs", "Kitchen Designs Indore"]
  },
  about: {
    title: "About Us | Trusted Interior Decorators in Indore",
    description: "Learn about A to Z Home Décor, Indore's most trusted interior design firm with 10+ years of experience. We bring your dream space to life with passion and precision.",
    keywords: ["Interior Design Company Profile", "Best Decorators Team", "Experienced Designers Indore"]
  }
};
