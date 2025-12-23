import { useEffect } from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { blogPosts } from "@/lib/blog-data";
import { galleryImages } from "@/lib/data";
import { Seo } from "@/components/Seo";

// Import images for mapping
import heroImage from "@assets/generated_images/spacejoy-KSfe2Z4REEM-unsplash.jpg";
import diningImage from "@assets/generated_images/dining_room_parallax.png";
import interiorImage from "@assets/generated_images/interior_design_service.png";
import kitchenImage from "@assets/generated_images/modular_kitchen_service.png";
import renderImage from "@assets/generated_images/3d_visualization_service.png";
import livingCat from "@assets/generated_images/living_room_category.png";
import kitchenCat from "@assets/generated_images/kitchen_category.png";
import bedroomCat from "@assets/generated_images/bedroom_category.png";
import officeCat from "@assets/generated_images/office_category.png";
import wallArt from "@assets/generated_images/wall_art_deco.png";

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

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!match) return null;

  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h1 className="text-4xl font-serif mb-4">Post Not Found</h1>
        <Button onClick={() => window.location.href = "/"}>Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden w-full">
      <Seo 
        title={post.title}
        description={post.excerpt}
        keywords={[...post.tags, "Interior Design Blog", "Home Decor Tips"]}
        type="article"
        image={imageMap[post.image] || heroImage}
        schema={{
          "@type": "BlogPosting",
          "headline": post.title,
          "image": [imageMap[post.image] || heroImage],
          "datePublished": post.date, // Format date if needed
          "author": {
            "@type": "Organization",
            "name": "A to Z Home Décor"
          }
        }}
      />
      <Navbar />

      <div className="pt-24 pb-16 px-4 md:px-6 container mx-auto max-w-4xl">
        <Button 
          variant="ghost" 
          className="mb-8 hover:bg-transparent hover:text-primary -ml-4"
          onClick={() => window.location.href = "/#blog"}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Button>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <span className="text-primary text-sm font-bold uppercase tracking-widest mb-2 block">
              Interior Design Insights
            </span>
            <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6 text-foreground">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground text-sm border-b border-border pb-8">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>By A to Z Home Décor</span>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto text-primary hover:text-primary/80 p-0 h-auto">
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
            </div>
          </div>

          <div className="aspect-video w-full overflow-hidden rounded-xl mb-10 shadow-lg">
            <img 
              src={imageMap[post.image] || heroImage} 
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div 
            className="prose prose-base md:prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-foreground/90"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </motion.article>

        {/* Call to Action Box */}
        <div className="mt-16 bg-secondary/10 p-8 rounded-xl border border-secondary/20 text-center">
          <h3 className="text-2xl font-serif mb-4">Ready to Transform Your Space?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact us today for a consultation and let's bring your dream interior to life.
          </p>
          <Button 
            size="lg" 
            className="rounded-full px-8"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get a Quote
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
