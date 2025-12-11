import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  Star,
  Play,
  ArrowUpRight,
  Calendar,
  Clock,
  HelpCircle,
  ChevronDown,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  businessInfo,
  services,
  categories,
  featuredProjects,
  testimonials,
  whyChooseUs,
  decorativeServices,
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

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center text-white space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs uppercase tracking-[0.2em] mb-4 backdrop-blur-sm">
              Premium Interior Solutions
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1]">
              Beautiful Finds <br />
              <span className="italic font-light">For Any Room</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            Transforming spaces into timeless experiences. We specialize in
            residential and commercial interiors that reflect your unique style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button
              size="lg"
              className="rounded-none h-14 px-8 text-base bg-white text-black hover:bg-white/90"
            >
              Book a Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-none h-14 px-8 text-base border-white text-white hover:bg-white/10 hover:text-white hover:border-white"
            >
              View Our Work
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

      {/* FEATURED SERVICES */}
      <section
        id="services"
        className="py-24 md:py-32 bg-background relative z-10"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                Our Expertise
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Design Services Tailored to You
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              From concept to completion, we offer a comprehensive range of
              services to bring your vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { ...services[0], img: interiorImage },
              { ...services[1], img: kitchenImage },
              { ...services[2], img: renderImage },
            ].map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-6">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10" />
                  <img
                    src={service.img}
                    alt={service.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 p-6 z-20">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>
                <ul className="space-y-1">
                  {service.features.slice(0, 2).map((f) => (
                    <li
                      key={f}
                      className="text-xs text-foreground/70 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-primary rounded-full" /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES CAROUSEL */}
      <section className="py-20 bg-card border-y border-border/40">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif mb-4">Explore by Category</h2>
            <p className="text-muted-foreground text-sm">
              Explore our specialized design solutions for every room.
            </p>
          </div>

          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent className="-ml-4">
              {[
                { ...categories[0], img: livingCat },
                { ...categories[1], img: kitchenCat },
                { ...categories[2], img: bedroomCat },
                { ...categories[3], img: officeCat },
                { title: "Dining", img: diningImage },
              ].map((cat, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 basis-1/2 md:basis-1/4 lg:basis-1/5"
                >
                  <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all p-1">
                      <div className="w-full h-full rounded-full overflow-hidden relative">
                        <img
                          src={cat.img}
                          alt={cat.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </div>
                    <span className="font-medium font-serif text-lg group-hover:text-primary transition-colors">
                      {cat.title}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section id="projects" className="py-24 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-serif">Featured Projects</h2>
            <Button
              variant="link"
              className="text-primary hover:text-primary/80"
            >
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "group relative",
                  i === 1 ? "md:mt-16" : "", // Offset layout for interest
                )}
              >
                <div className="relative overflow-hidden aspect-[4/3] mb-6">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                  <img
                    src={
                      i === 0 ? diningImage : i === 1 ? heroImage : officeCat
                    }
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xs">
                      {project.summary}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="rounded-full h-10 w-10 p-0 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARALLAX SHOWCASE */}
      <section
        className="relative py-32 md:py-48 bg-fixed bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${diningImage})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="container relative z-10 px-4 md:px-6 text-center text-white">
          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Good design is the only investment <br /> with a guaranteed return.
          </h2>
          <Button
            size="lg"
            className="bg-white text-black hover:bg-white/90 rounded-none px-8"
          >
            Start Your Project
          </Button>
        </div>
      </section>

      {/* DECORATIVE SERVICES */}
      <section className="py-24 bg-card">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Finishing Touches
            </h2>
            <p className="text-muted-foreground">
              Elevate your space with our premium decorative services. From
              custom glass work to curated wall art.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {decorativeServices.map((service, i) => (
              <div key={i} className="group text-center">
                <div className="overflow-hidden aspect-square mb-4 rounded-full border-4 border-transparent group-hover:border-primary/10 transition-all p-1">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <img
                      src={
                        service.title === "Glass Work"
                          ? wallArt
                          : service.title === "Mirror Work"
                            ? bedroomCat
                            : service.title === "Wall Art"
                              ? wallArt
                              : livingCat
                      }
                      alt={service.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  </div>
                </div>
                <h3 className="font-serif text-lg mb-1">{service.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RENOVATION PROCESS & FAQ */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                Our Process
              </span>
              <h2 className="text-4xl font-serif mb-6">
                Seamless Renovation Experience
              </h2>
              <p className="text-muted-foreground mb-8">
                We handle everything from the initial design concept to the
                final installation, ensuring a stress-free renovation journey.
              </p>

              <div className="space-y-8">
                {[
                  {
                    title: "Consultation",
                    desc: "We meet to understand your needs, style, and budget.",
                    icon: Calendar,
                  },
                  {
                    title: "Design & 3D",
                    desc: "Our team creates detailed layouts and photorealistic 3D renders.",
                    icon: ArrowUpRight,
                  },
                  {
                    title: "Execution",
                    desc: "Skilled craftsmen bring the design to life with precision.",
                    icon: Clock,
                  },
                  {
                    title: "Handover",
                    desc: "We deliver your dream space, clean and ready to enjoy.",
                    icon: Check,
                  },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 text-primary font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-serif text-lg mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card p-8 shadow-sm border border-border/50">
              <h3 className="font-serif text-2xl mb-6">
                Frequently Asked Questions
              </h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    What is the typical timeline?
                  </AccordionTrigger>
                  <AccordionContent>
                    Timelines vary by project size, but a standard room
                    renovation typically takes 3-4 weeks from design approval.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Do you provide warranty?</AccordionTrigger>
                  <AccordionContent>
                    Yes, we provide a 5-year warranty on modular kitchens and a
                    1-year service warranty on all other interior works.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Is consultation free?</AccordionTrigger>
                  <AccordionContent>
                    Yes, the initial consultation and site visit within our
                    service area are completely complimentary.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST INSIGHTS (BLOG) */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <h2 className="text-4xl font-serif text-center mb-12">
            Latest Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Top Interior Trends for 2025",
                category: "Trends",
                date: "Oct 12, 2024",
                img: livingCat,
              },
              {
                title: "Maximizing Small Spaces",
                category: "Tips",
                date: "Sep 28, 2024",
                img: bedroomCat,
              },
              {
                title: "Choosing the Right Colors",
                category: "Guide",
                date: "Sep 15, 2024",
                img: wallArt,
              },
            ].map((post, i) => (
              <div
                key={i}
                className="group cursor-pointer bg-background border border-border/50 overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center text-xs text-muted-foreground mb-3">
                    <span className="text-primary font-medium uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-foreground/70 group-hover:text-primary"
                  >
                    Read Article <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center space-y-4 p-6 border border-white/10 hover:bg-white/5 transition-colors"
              >
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center mb-2">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-sm opacity-80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32">
        <div className="container px-4 md:px-6">
          <h2 className="text-center font-serif text-4xl mb-16">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-none shadow-lg bg-card/50">
                <CardContent className="pt-8 px-8 pb-8">
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-serif font-bold text-muted-foreground">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{t.name}</h4>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-card border-t border-border">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                  Get In Touch
                </span>
                <h2 className="text-4xl font-serif mb-4">
                  Let's Discuss Your Project
                </h2>
                <p className="text-muted-foreground">
                  Ready to transform your space? Fill out the form below or
                  contact us directly. We'd love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Phone</h4>
                    <p className="text-muted-foreground text-sm">
                      {businessInfo.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Play className="h-5 w-5 text-primary fill-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Visit Us</h4>
                    <p className="text-muted-foreground text-sm max-w-xs">
                      {businessInfo.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-none shadow-xl">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <Input
                        placeholder="Your Name"
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone</label>
                      <Input
                        placeholder="Your Phone"
                        className="bg-background"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea
                      placeholder="Tell us about your project..."
                      className="min-h-[120px] bg-background"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white h-12"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MAP EMBED */}
      <div className="h-[400px] w-full bg-muted grayscale invert contrast-75 opacity-80">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5620945952445!2d77.4299!3d28.6129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cee3d4e3485ed%3A0xe02a6b0c67598829!2sGaur%20City%20Plaza!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <Footer />
    </div>
  );
}
