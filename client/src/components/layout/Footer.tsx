import { businessInfo } from "@/lib/data";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-bold">A to Z</h3>
              <p className="text-[0.6rem] uppercase tracking-widest opacity-70">
                Home Décor & Home Solution
              </p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Modern Interiors Designed for Better Living. Transforming spaces
              into timeless experiences.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/atozhomedecorhomesolution?igsh=ZDcyMmg5OHFpZDJ1"
                className="text-white/60 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61585291226091"
                className="text-white/60 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg">Services</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <a href="/services">
                <li className="mb-2">Residential Interior</li>
              </a>
              <a href="/services">
                <li className="mb-2">Commercial Interiors</li>
              </a>
              <a href="/services" >
                <li className="mb-2">3D Visualization</li>
              </a>
              <a href="/services">
                <li className="mb-2">Renovation Services</li>
              </a>
              <a href="/services">
                <li className="mb-2">Décor & Enhancements</li>
              </a>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>{businessInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>{businessInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
         
          <p>
            © {new Date().getFullYear()} A to Z Home Decor. All rights
            reserved.
          </p>
          <p>
            Made with ❤️ By UDM Techno
          </p>
        </div>
      </div>
    </footer>
  );
}
