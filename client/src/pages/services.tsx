import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { Seo } from "@/components/Seo";
import { pageSeo } from "@/lib/seo-data";
import heroImage from "@assets/generated_images/14.png";
import interiorImage from "@assets/generated_images/interior_design_service.png";
import kitchenImage from "@assets/generated_images/21.png";
import renderImage from "@assets/generated_images/3d_visualization_service.png";
import livingCat from "@assets/generated_images/15.png";
import officeCat from "@assets/generated_images/17.png";
import wallArt from "@assets/generated_images/wall_art_deco.png";

const imageMap: Record<string, string> = {
  hero: heroImage,
  living: livingCat,
  office: officeCat,
  render: renderImage,
  kitchen: kitchenImage,
  wallArt: wallArt,
};

export default function Services() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden w-full">
      <Seo 
        title={pageSeo.services.title}
        description={pageSeo.services.description}
        keywords={pageSeo.services.keywords}
      />
      <Navbar />

      {/* Header */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl font-medium mb-4"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto"
          >
            Comprehensive interior design solutions tailored to your unique
            lifestyle and needs.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 md:gap-12 items-center`}
              >
                <div className="flex-1 w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden relative group">
                  <img
                    src={
                      i === 0
                        ? livingCat
                        : i === 1
                          ? officeCat
                          : i === 2
                            ? renderImage
                            : i === 3
                              ? kitchenImage
                              : wallArt
                    }
                    alt={service.title}
                    className="w-full h-full  transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>

                <div className="flex-1 space-y-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm font-medium"
                      >
                        <Check className="h-4 w-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="mt-6 rounded-full"
                    onClick={() => (window.location.href = "/#contact")}
                  >
                    Book Consultation
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
