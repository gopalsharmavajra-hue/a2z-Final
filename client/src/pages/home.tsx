import { useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Star,
  Play,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  X,
  PenTool,
  Box,
  Hammer,
  Key
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  businessInfo,
  companyOverview,
  services,
  portfolioCategories,
  featuredProjects,
  testimonials,
  workflowSteps,
  galleryImages,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// Import generated images
import heroImage from "@assets/generated_images/luxury_living_room_hero.png";
import diningImage from "@assets/generated_images/dining_room_parallax.png";
import interiorImage from "@assets/generated_images/interior_design_service.png";
import kitchenImage from "@assets/generated_images/modular_kitchen_service.png";
import renderImage from "@assets/generated_images/3d_visualization_service.png";
import livingCat from "@assets/generated_images/living_room_category.png";
import kitchenCat from "@assets/generated_images/kitchen_category.png";
import bedroomCat from "@assets/generated_images/bedroom_category.png";
import officeCat from "@assets/generated_images/office_category.png";
import wallArt from "@assets/generated_images/wall_art_deco.png";

// Map image keys to imports
const imageMap: Record<string, string> = {
  hero: heroImage,
  living: livingCat,
  dining: diningImage,
  kitchen: kitchenImage,
  bedroom: bedroomCat,
  office: officeCat,
  render: renderImage,
  wallArt: wallArt,
};

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? featuredProjects 
    : featuredProjects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center text-white space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-6">
              Modern Interiors <br />
              <span className="italic font-light">Designed for Better Living</span>
            </h1>
            <p className="text-lg md:text-xl font-light tracking-wide uppercase opacity-90 mb-8">
              Residential • Commercial • 3D Visualization • Renovation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button
              size="lg"
              className="rounded-full h-14 px-8 text-base bg-white text-black hover:bg-white/90 transition-all hover:scale-105"
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full h-14 px-8 text-base border-white text-white hover:bg-white/10 hover:text-white hover:border-white transition-all hover:scale-105"
            >
              Get a Quote
            </Button>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        </motion.div>
      </section>

      {/* 2. COMPANY OVERVIEW */}
      <section id="about" className="py-24 bg-background relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-4 block">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
              A to Z Home Décor & Home Solution
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {companyOverview.description}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyOverview.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/5 border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section id="services" className="py-24 bg-secondary/5">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Core Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive design and renovation solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-background rounded-xl overflow-hidden border border-border/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors z-10" />
                  <img
                    src={i === 0 ? livingCat : i === 1 ? officeCat : i === 2 ? renderImage : i === 3 ? kitchenImage : wallArt}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full z-20 shadow-sm">
                    <service.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-serif font-medium mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.slice(0, 3).map((f) => (
                      <span key={f} className="text-[10px] uppercase tracking-wider bg-secondary/10 px-2 py-1 rounded-sm text-foreground/70">
                        {f}
                      </span>
                    ))}
                    {service.features.length > 3 && (
                      <span className="text-[10px] uppercase tracking-wider bg-secondary/10 px-2 py-1 rounded-sm text-foreground/70">
                        +{service.features.length - 3}
                      </span>
                    )}
                  </div>

                  <Button variant="link" className="p-0 h-auto text-primary text-sm font-medium group-hover:underline decoration-primary/50 underline-offset-4">
                    Learn More <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO / PROJECTS */}
      <section id="portfolio" className="py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center mb-12 text-center">
            <h2 className="text-4xl font-serif mb-8">Our Projects</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {portfolioCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm transition-all duration-300",
                    activeCategory === cat
                      ? "bg-primary text-white shadow-md"
                      : "bg-secondary/10 text-foreground/70 hover:bg-secondary/20"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative cursor-pointer"
                >
                  <div className="aspect-[4/5] md:aspect-square overflow-hidden rounded-lg relative">
                    <img
                      src={imageMap[project.imageKey] || heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Always visible overlay (gradient) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                      <span className="text-primary text-xs font-bold uppercase tracking-widest mb-1">
                        {project.category}
                      </span>
                      <h3 className="text-white text-xl font-serif mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-white/80 text-sm group-hover:text-white transition-colors">
                        View Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="text-center mt-12">
             <Button variant="outline" size="lg" className="rounded-full px-8">
               View All Projects
             </Button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIAL SLIDER */}
      <section id="testimonials" className="py-24 bg-primary/5">
        <div className="container px-4 md:px-6">
          <h2 className="text-center font-serif text-4xl mb-16">Client Testimonials</h2>

          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i}>
                  <div className="p-6">
                    <Card className="border-none shadow-none bg-transparent">
                      <CardContent className="flex flex-col items-center text-center p-6">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-2xl font-serif text-primary">
                          {t.name.charAt(0)}
                        </div>
                        <div className="flex gap-1 mb-4 text-primary">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={cn("h-4 w-4 fill-current", i < Math.floor(t.rating) ? "text-primary" : "text-muted")} />
                          ))}
                        </div>
                        <p className="text-xl md:text-2xl font-serif italic text-foreground/80 mb-6 leading-relaxed">
                          "{t.text}"
                        </p>
                        <div>
                          <h4 className="font-bold">{t.name}</h4>
                          <p className="text-sm text-muted-foreground">{t.role} • {t.projectType}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-background border-none hover:bg-primary hover:text-white" />
            <CarouselNext className="hidden md:flex bg-background border-none hover:bg-primary hover:text-white" />
          </Carousel>
        </div>
      </section>

      {/* 6. PROJECT WORKFLOW */}
      <section id="process" className="py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">How We Work</h2>
            <p className="text-muted-foreground">From concept to reality in simple steps.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-border/50 -z-10" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {workflowSteps.slice(0, 4).map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center group relative">
                  {/* Mobile Connecting Line (Vertical) */}
                  {i < 3 && (
                     <div className="md:hidden absolute top-24 bottom-[-3rem] w-0.5 bg-border/50 left-1/2 -translate-x-1/2 -z-10" />
                  )}
                  
                  <div className="w-24 h-24 rounded-full bg-background border-4 border-secondary/20 flex items-center justify-center mb-6 group-hover:border-primary transition-colors duration-300 relative shadow-sm">
                     <span className="text-3xl font-serif text-muted-foreground/10 font-bold absolute">0{i + 1}</span>
                     {i === 0 && <Calendar className="h-8 w-8 text-primary relative z-10" />}
                     {i === 1 && <MapPin className="h-8 w-8 text-primary relative z-10" />}
                     {i === 2 && <PenTool className="h-8 w-8 text-primary relative z-10" />}
                     {i === 3 && <Box className="h-8 w-8 text-primary relative z-10" />}
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground max-w-[200px]">{step.description}</p>
                </div>
              ))}
            </div>
            
            {/* Second Row for remaining steps if any, or just keep it simple with 4 main steps for visual clarity as requested "process like" often implies a linear flow */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mt-12 lg:mt-16">
               <div className="hidden lg:block absolute top-[calc(100%-11rem)] left-[12.5%] right-[12.5%] h-0.5 bg-border/50 -z-10" />
               {workflowSteps.slice(4, 8).map((step, i) => (
                <div key={i + 4} className="flex flex-col items-center text-center group relative">
                   {/* Mobile Connecting Line (Vertical) */}
                  {i < 3 && (
                     <div className="md:hidden absolute top-24 bottom-[-3rem] w-0.5 bg-border/50 left-1/2 -translate-x-1/2 -z-10" />
                  )}
                  
                  <div className="w-24 h-24 rounded-full bg-background border-4 border-secondary/20 flex items-center justify-center mb-6 group-hover:border-primary transition-colors duration-300 relative shadow-sm">
                     <span className="text-3xl font-serif text-muted-foreground/10 font-bold absolute">0{i + 5}</span>
                     {i === 0 && <span className="text-primary font-serif text-2xl relative z-10">Mt</span>} {/* Material */}
                     {i === 1 && <Hammer className="h-8 w-8 text-primary relative z-10" />} {/* Execution */}
                     {i === 2 && <Check className="h-8 w-8 text-primary relative z-10" />} {/* Quality */}
                     {i === 3 && <Key className="h-8 w-8 text-primary relative z-10" />} {/* Handover */}
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground max-w-[200px]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY SECTION (Masonry-ish) */}
      <section id="gallery" className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-4xl font-serif text-center mb-12">Gallery</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {galleryImages.map((img, i) => (
              <Dialog key={i}>
                <DialogTrigger asChild>
                  <div className={cn(
                    "relative overflow-hidden rounded-lg cursor-zoom-in group",
                    i === 0 || i === 4 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
                  )}>
                    <img 
                      src={imageMap[img.src] || heroImage} 
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                  <img 
                    src={imageMap[img.src] || heroImage} 
                    alt={img.alt}
                    className="w-full h-full object-contain max-h-[90vh] rounded-md" 
                  />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-secondary/5">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                  Get in Touch
                </span>
                <h2 className="text-4xl font-serif mb-4">Let's Discuss Your Project</h2>
                <p className="text-muted-foreground">
                  Fill out the form below or call us to schedule your free consultation.
                </p>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <label className="text-sm font-medium">Name</label>
                     <Input placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium">Phone</label>
                     <Input placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea placeholder="Tell us about your project requirements..." className="min-h-[120px]" />
                </div>
                <Button size="lg" className="w-full bg-primary text-white hover:bg-primary/90">
                  Send Message
                </Button>
              </form>

              <div className="flex items-center gap-4 pt-4">
                <Button variant="outline" className="flex-1 gap-2 border-green-600 text-green-600 hover:bg-green-50" asChild>
                  <a href={businessInfo.social.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> WhatsApp Us
                  </a>
                </Button>
                <Button variant="outline" className="flex-1 gap-2" asChild>
                   <a href={`tel:${businessInfo.phone}`}>
                    <Phone className="h-4 w-4" /> Call Now
                   </a>
                </Button>
              </div>
            </div>

            {/* Info & Map */}
            <div className="space-y-8">
              <Card className="bg-primary text-primary-foreground border-none">
                <CardContent className="p-8 space-y-6">
                  <h3 className="font-serif text-2xl">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 shrink-0 opacity-80" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-sm opacity-80 leading-relaxed">{businessInfo.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Phone className="h-6 w-6 shrink-0 opacity-80" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm opacity-80">{businessInfo.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Mail className="h-6 w-6 shrink-0 opacity-80" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm opacity-80">{businessInfo.email}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Embed */}
              <div className="h-[300px] w-full rounded-xl overflow-hidden shadow-sm border border-border/50 bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.562095863261!2d77.4272895761884!3d28.61291108498451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cee3d4e3485ed%3A0xe02a63d91963071!2sGaur%20City%20Plaza!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
