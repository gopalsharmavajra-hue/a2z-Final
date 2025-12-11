import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-3 border-border/40"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col">
            <span className={cn(
              "font-serif text-xl md:text-2xl font-bold tracking-tight transition-colors",
              isScrolled ? "text-foreground" : "text-white"
            )}>
              A to Z
            </span>
            <span className={cn(
              "text-[0.6rem] md:text-[0.65rem] uppercase tracking-widest font-medium transition-colors",
              isScrolled ? "text-muted-foreground" : "text-white/80"
            )}>
              Home Décor & Home Solution
            </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative group",
                isScrolled ? "text-foreground" : "text-white"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button 
            className="hidden lg:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6"
            asChild
          >
            <a href="#contact">Get Free Consultation</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-foreground">
                <Menu className={cn("h-6 w-6", isScrolled ? "text-foreground" : "text-white")} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-10">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-lg font-medium hover:text-primary transition-colors border-b border-border/50 pb-2"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <div className="border-t pt-8 space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{businessInfo.phone}</span>
                  </div>
                  <div className="flex gap-4">
                    <a href={businessInfo.social.instagram} className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors">
                      <Instagram className="h-5 w-5 text-primary" />
                    </a>
                    <a href={businessInfo.social.facebook} className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors">
                      <Facebook className="h-5 w-5 text-primary" />
                    </a>
                    <a href={businessInfo.social.whatsapp} className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors">
                      <MessageCircle className="h-5 w-5 text-primary" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
