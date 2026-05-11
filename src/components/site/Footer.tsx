import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-bark text-cream">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Logo light />
            <p className="text-sm text-cream/70 max-w-xs">
              India's largest network of schools — nurturing scholars, leaders and innovators since 1986.
            </p>
            <div className="flex gap-3 pt-2">
              {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 hover:bg-clay hover:border-clay transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-base mb-4 text-cream">Explore</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><Link to="/about" className="hover:text-cream">About</Link></li>
              <li><Link to="/academics" className="hover:text-cream">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-cream">Admissions</Link></li>
              <li><Link to="/campuses" className="hover:text-cream">Campuses</Link></li>
              <li><Link to="/gallery" className="hover:text-cream">Gallery</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-base mb-4 text-cream">Programs</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>CBSE</li>
              <li>ICSE</li>
              <li>IIT Foundation</li>
              <li>NEET Foundation</li>
              <li>Olympiads</li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-base text-cream">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-accent" /> Madhapur, Hyderabad — 500081, Telangana</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-accent" /> 040 2354 0025</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-accent" /> admissions@srichaitanya.net</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Sri Chaitanya Schools. All rights reserved.</p>
          <p>Crafted with care · Building bright futures since 1986</p>
        </div>
      </div>
    </footer>
  );
}
