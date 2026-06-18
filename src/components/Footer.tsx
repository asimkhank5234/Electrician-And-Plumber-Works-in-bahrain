import React from "react";
import { Phone, Star, Mail, MapPin, ShieldCheck, Heart, ArrowRight } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Upper footer trust banner */}
      <div className="border-b border-slate-800 bg-slate-950/60 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Licensed & Certified</h4>
                <p className="mt-1 text-xs text-slate-400">
                  All jobs are executed by fully trained, licensed technicians adhering to local safety regulations.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                <Star className="h-6 w-6 fill-amber-400" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">4.9 Star Google Rating</h4>
                <p className="mt-1 text-xs text-slate-400">
                  Backed by 73 verified 5-star customer reviews across Bahrain. Professional, punctual, and clean.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:col-span-2 lg:col-span-1">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">24/7 Rapid Hotlines</h4>
                <p className="mt-1 text-xs text-slate-400">
                  We maintain radio-dispatched mobile repair vans ready to move instantly to your location anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white font-display text-sm font-black">
                EP
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Electrician & Plumber Works
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Your trusted, local 24-hour service contractor in Bahrain. Specializing in top-tier electrical troubleshooting, plumbing leak repair, AC maintenance, painting, and professional tiling work.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-emerald-400">Open 24/7 (Inc. Public Holidays)</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Service Navigation</h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleNavClick("home")}
                  className="flex items-center gap-1.5 hover:text-white transition-all text-slate-400 cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 text-sky-500" />
                  Homepage Overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("services")}
                  className="flex items-center gap-1.5 hover:text-white transition-all text-slate-400 cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 text-sky-500" />
                  Services Directory
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("estimator")}
                  className="flex items-center gap-1.5 hover:text-white transition-all text-slate-400 cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 text-sky-500" />
                  Instant Cost Estimator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("emergency")}
                  className="flex items-center gap-1.5 text-rose-400 hover:text-rose-300 transition-all cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 text-rose-500" />
                  24/7 Urgent Emergency Line
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("reviews")}
                  className="flex items-center gap-1.5 hover:text-white transition-all text-slate-400 cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 text-sky-500" />
                  Reviews, Gallery & Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Scopes */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Our Specialties</h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              <li>• Electrical Short Circuit Repairs & Wiring</li>
              <li>• Plumbing Pipe Leaks & Water Pump fixes</li>
              <li>• Water Heater Installs & Tank Plumbing</li>
              <li>• High-Pressure Chemical AC Coil Wash</li>
              <li>• Kitchen, Bathroom & Shower Tiling works</li>
              <li>• Wall Gypsum Repair & Paint Contracting</li>
              <li>• TV Wall Bracket Mounting & Locks repairs</li>
            </ul>
          </div>

          {/* Column 4: Contact Core */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Official Office</h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>Manama & All locations in Bahrain (Riffa, Muharraq, Saar, Isa Town, Hidd, Amwaj)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <a href="tel:+97337990217" className="hover:text-white font-bold text-amber-400">
                  +973 3799 0217
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <a href="mailto:info@electricianplumberbahrain.com" className="hover:text-white">
                  info@electricianplumberbahrain.com
                </a>
              </div>
            </div>

            {/* Direct Instant Action Call Button */}
            <div className="pt-2">
              <a
                href="tel:+97337990217"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/10 hover:bg-amber-600 transition-all active:scale-95 duration-200"
              >
                <Phone className="h-3.5 w-3.5" />
                CALL AGENT DIRECTLY
              </a>
            </div>
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Electrician And Plumber Works Bahrain. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 justify-center">
            Designed with <Heart className="h-3 w-3 text-rose-500 fill-rose-500" /> for Bahrain homeowners & businesses.
          </p>
          <div className="flex gap-4 text-[11px] text-slate-500">
            <span className="hover:text-slate-400 cursor-pointer">Sitemap</span>
            <span className="hover:text-slate-400 cursor-pointer">SEO Meta</span>
            <span className="hover:text-slate-400 cursor-pointer">Emergency Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
