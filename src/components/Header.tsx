import React, { useState } from "react";
import { Phone, Clock, Menu, X, ShieldCheck, Star } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "estimator", label: "Price Estimator" },
    { id: "emergency", label: "24/7 Emergency" },
    { id: "reviews", label: "Reviews & Contact" },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Top emergency announcement ticker bar */}
      <div className="bg-slate-900 py-1.5 px-4 text-center text-xs font-medium text-white transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-slate-300">Available Now in Bahrain:</span>
            <span className="font-semibold text-emerald-400 animate-pulse">Open 24 Hours</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              100% Certified Works
            </span>
            <span className="h-3 w-[1px] bg-slate-700"></span>
            <span className="flex items-center gap-1 text-slate-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              4.9/5 Rating (73 Reviews)
            </span>
          </div>
          <div>
            <a
              href="tel:+97337990217"
              className="flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 active:scale-95 transition-all"
            >
              <Phone className="h-3 w-3" />
              +973 3799 0217
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Brand area */}
          <div 
            onClick={() => handleNavClick("home")} 
            className="flex cursor-pointer items-center gap-2.5 group select-none"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-sky-600 text-white shadow-md shadow-sky-600/10 transition-transform group-hover:scale-105 active:scale-95">
              {/* Lightning Bolt and Water Droplet overlapping style */}
              <span className="font-display text-lg font-black tracking-tighter">EP</span>
              <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 border border-white text-[9px] font-bold text-amber-400 shadow-sm">
                24
              </div>
            </div>
            <div>
              <h1 className="font-display text-base font-extrabold tracking-tight text-slate-900 md:text-lg">
                Electrician & Plumber
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Works & Maintenance • Bahrain
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-sky-600 bg-sky-50 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                  {item.id === "emergency" && (
                    <span className="absolute -top-1.5 -right-1 px-1.5 py-0.5 text-[8px] font-bold text-white bg-rose-500 rounded-full animate-bounce">
                      SOS
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://wa.me/97337990217?text=Hello%20Electrician%20and%20Plumber%20Works,%20I'm%20contacting%20you%20from%20your%20website..."
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/10 hover:bg-emerald-600 hover:shadow-emerald-600/20 active:scale-95 transition-all"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.448 4.748 1.449 5.485.002 9.948-4.459 9.952-9.947.002-2.661-1.03-5.161-2.903-7.037C16.57 1.745 14.075 1.05 11.42 1.05 5.938 1.05 1.474 5.511 1.47 11c-.001 1.765.467 3.491 1.354 5.02L1.82 20.354l4.827-1.2zm12.355-5.952c-.3-.15-1.77-.875-2.045-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C10.1 7.225 9.5 5.75 9.25 5.15c-.244-.593-.49-.512-.675-.521-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 1.05-.275.975-1.05 4.1-1.05 4.4 0 .3.3.6.65.625.034.002.066.015.1.03 2.125 1.012 3.5 3.175 3.825 3.6.325.425 2.615 4.15 6.325 5.675.88.36 1.57.575 2.11.75.885.28 1.69.24 2.33.145.71-.105 1.77-.725 2.02-1.39.25-.665.25-1.24.175-1.39-.075-.15-.275-.25-.575-.4z"/>
              </svg>
              Chat WhatsApp
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 active:scale-95 transition-all"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white py-4 px-4 shadow-xl md:hidden animate-in fade-in slide-in-from-top-6 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-all ${
                    isActive
                      ? "text-sky-600 bg-sky-50"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === "emergency" ? (
                    <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[9px] font-bold text-white">
                      24/7 SOS
                    </span>
                  ) : isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-600"></span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 space-y-3">
            <div className="flex items-center gap-3 px-3">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-slate-700">
                4.9/5 Rating (73 Google Reviews)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="tel:+97337990217"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-900 shadow-sm active:scale-95 transition-all"
              >
                <Phone className="h-4 w-4 text-sky-600" />
                Call +973 3799
              </a>
              <a
                href="https://wa.me/97337990217?text=Hello%20Electrician%20and%20Plumber%20Works,%20I'm%20contacting%20you%20from%20your%20website..."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-xs font-bold text-white shadow-md active:scale-95 transition-all"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.448 4.748 1.449 5.485.002 9.948-4.459 9.952-9.947.002-2.661-1.03-5.161-2.903-7.037C16.57 1.745 14.075 1.05 11.42 1.05 5.938 1.05 1.474 5.511 1.47 11c-.001 1.765.467 3.491 1.354 5.02L1.82 20.354l4.827-1.2zm12.355-5.952c-.3-.15-1.77-.875-2.045-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C10.1 7.225 9.5 5.75 9.25 5.15c-.244-.593-.49-.512-.675-.521-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 1.05-.275.975-1.05 4.1-1.05 4.4 0 .3.3.6.65.625.034.002.066.015.1.03 2.125 1.012 3.5 3.175 3.825 3.6.325.425 2.615 4.15 6.325 5.675.88.36 1.57.575 2.11.75.885.28 1.69.24 2.33.145.71-.105 1.77-.725 2.02-1.39.25-.665.25-1.24.175-1.39-.075-.15-.275-.25-.575-.4z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
