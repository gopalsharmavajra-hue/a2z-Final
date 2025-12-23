import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { companyOverview, testimonials } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Seo } from "@/components/Seo";
import { pageSeo } from "@/lib/seo-data";

// Import images
import heroImage from "@assets/generated_images/luxury_living_room_hero.png";
import officeCat from "@assets/generated_images/office_category.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden w-full">
      <Seo 
        title={pageSeo.about.title}
        description={pageSeo.about.description}
        keywords={pageSeo.about.keywords}
      />
      <Navbar />
      
      {/* Header */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${officeCat})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl font-medium mb-4"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto"
          >
            Crafting beautiful spaces with passion and precision since our inception.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src={heroImage} 
                  alt="Interior Design Studio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full -z-10 hidden lg:block" />
              <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-primary/20 rounded-full -z-10 hidden lg:block" />
            </div>
            
            <div className="space-y-8">
              <div>
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-4 block">
                  Who We Are
                </span>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                  A to Z Home Décor & Home Solution
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {companyOverview.description}
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We believe that every space tells a story. Our mission is to help you write yours through thoughtful design, expert craftsmanship, and attention to detail that transforms houses into homes and offices into inspiring workspaces.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {companyOverview.features.map((feature, i) => (
                  <div key={i} className="bg-secondary/5 p-4 rounded-lg border border-border/50">
                    <feature.icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="font-serif font-medium mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/5">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-4 block">
              Testimonials
            </span>
            <h2 className="text-4xl font-serif">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-none shadow-md">
                <CardContent className="p-8">
                  <Quote className="h-8 w-8 text-primary/20 mb-4" />
                  <p className="text-lg font-serif italic text-foreground/80 mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
