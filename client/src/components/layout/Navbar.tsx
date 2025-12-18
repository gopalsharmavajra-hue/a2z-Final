import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Menu,
  X,
  Phone,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@assets/generated_images/fab_icon__3_-removebg-preview.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-2 border-border/40"
          : "bg-transparent py-3",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        {/* <Link href="/" className="flex flex-col">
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
        </Link> */}

        <Link href="/" className="flex flex-col items-center gap-1">
          {/* Logo Image */}
          <img
            src={logo}
            alt="A to Z Home Decor & Home Solution Logo"
            className="w-auto h-12 md:h-14 object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden text-lg lg:flex items-center gap-6 xl:gap-8">
          {/* Home */}
          <Link href="/">
            <a
              className={cn(
                "text-lg font-medium transition-colors hover:text-primary relative group",
                isScrolled ? "text-foreground" : "text-black",
              )}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          </Link>

          {/* Services Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "flex items-center gap-1 text-lg font-medium transition-colors hover:text-primary outline-none",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              <Link href="/services">Services</Link>
              <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="w-48 bg-white text-foreground shadow-lg border border-gray-200"
            >
              <DropdownMenuItem asChild>
                <Link href="/services">All Services</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/services">Residential Interior</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/services">Commercial Interiors</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/services">3D Visualization</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/services">Renovation</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Portfolio Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "flex items-center gap-1 text-lg font-medium transition-colors hover:text-primary outline-none",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              <Link href="/portfolio">Portfolio</Link>{" "}
              <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-48 bg-white text-foreground shadow-lg border border-gray-200"
            >
              <DropdownMenuItem asChild>
                <Link href="/portfolio">Featured Projects</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/portfolio">Gallery</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* About Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "flex items-center gap-1 text-lg font-medium transition-colors hover:text-primary outline-none",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              <Link href="/about">About</Link>{" "}
              <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-48 bg-white text-foreground shadow-lg border border-gray-200"
            >
              <DropdownMenuItem asChild>
                <Link href="/about">Our Story</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/about">Testimonials</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="#contact">Contact Us</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button
            className="hidden lg:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6"
            asChild
          >
            <a href="tel:+918109400689">
              <Phone className="mr-2 h-4 w-4" /> Call Now
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-foreground"
              >
                <Menu
                  className={cn(
                    "h-6 w-6",
                    isScrolled ? "text-foreground" : "text-white",
                  )}
                />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-10">
                <div className="flex flex-col gap-2">
                  <Link href="/">
                    <a className="text-lg font-medium hover:text-primary transition-colors py-2 border-b border-border/50">
                      Home
                    </a>
                  </Link>
                  <div className="py-2 border-b border-border/50">
                    <Link href="/services">
                      <a className="text-lg font-medium hover:text-primary transition-colors block mb-2">
                        Services
                      </a>
                    </Link>
                    <div className="flex flex-col gap-2 pl-4 text-sm text-muted-foreground">
                      <Link href="/services">Residential</Link>
                      <Link href="/services">Commercial</Link>
                    </div>
                  </div>
                  <div className="py-2 border-b border-border/50">
                    <Link href="/portfolio">
                      <a className="text-lg font-medium hover:text-primary transition-colors block mb-2">
                        Portfolio
                      </a>
                    </Link>
                  </div>
                  <div className="py-2 border-b border-border/50">
                    <Link href="/about">
                      <a className="text-lg font-medium hover:text-primary transition-colors block mb-2">
                        About
                      </a>
                    </Link>
                    <div className="flex flex-col gap-2 pl-4 text-sm text-muted-foreground">
                      <a href="#contact">Contact</a>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-8 space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">+91 81094 00689</span>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={businessInfo.social.instagram}
                      className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors"
                    >
                      <Instagram className="h-5 w-5 text-primary" />
                    </a>
                    <a
                      href={businessInfo.social.facebook}
                      className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors"
                    >
                      <Facebook className="h-5 w-5 text-primary" />
                    </a>
                    <a
                      href={businessInfo.social.whatsapp}
                      className="p-2 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors"
                    >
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
