import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { portfolioCategories, featuredProjects, galleryImages } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Seo } from "@/components/Seo";
import { pageSeo } from "@/lib/seo-data";

// Import images
import heroImage from "@assets/generated_images/luxury_living_room_hero.png";
import diningImage from "@assets/generated_images/dining_room_parallax.png";
import kitchenImage from "@assets/generated_images/modular_kitchen_service.png";
import renderImage from "@assets/generated_images/3d_visualization_service.png";
import livingCat from "@assets/generated_images/living_room_category.png";
import officeCat from "@assets/generated_images/office_category.png";
import wallArt from "@assets/generated_images/wall_art_deco.png";
import bedroomCat from "@assets/generated_images/bedroom_category.png";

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

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? featuredProjects 
    : featuredProjects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden w-full">
      <Seo 
        title={pageSeo.portfolio.title}
        description={pageSeo.portfolio.description}
        keywords={pageSeo.portfolio.keywords}
      />
      <Navbar />
      
      {/* Header */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${diningImage})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl font-medium mb-4"
          >
            Our Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto"
          >
            A showcase of our finest interior design and renovation projects.
          </motion.p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center mb-12 text-center">
            <h2 className="text-4xl font-serif mb-8">Featured Projects</h2>
            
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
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
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 flex flex-col justify-end p-6">
                      <span className="text-primary text-xs font-bold uppercase tracking-widest mb-1 drop-shadow-md">
                        {project.category}
                      </span>
                      <h3 className="text-white text-xl font-serif mb-2 drop-shadow-md">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {/* Gallery Grid */}
          <h2 className="text-4xl font-serif text-center mb-12">Project Gallery</h2>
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
      
      <Footer />
    </div>
  );
}
