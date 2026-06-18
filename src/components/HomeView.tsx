import React from "react";
import { Phone, Star, ShieldCheck, Clock, Zap, Droplet, Hammer, CheckCircle2, ArrowRight } from "lucide-react";

interface HomeViewProps {
  setCurrentPage: (page: string) => void;
  onSelectCategory: (catId: string) => void;
}

export default function HomeView({ setCurrentPage, onSelectCategory }: HomeViewProps) {
  const quickLinks = [
    { id: "electrical", label: "Electrical Works", icon: Zap, color: "bg-amber-500 hover:bg-amber-600 text-amber-950", border: "border-amber-200" },
    { id: "plumbing", label: "Plumbing repairs", icon: Droplet, color: "bg-sky-500 hover:bg-sky-600 text-white", border: "border-sky-200" },
    { id: "ac", label: "AC Servicing", icon: Clock, color: "bg-blue-500 hover:bg-blue-600 text-white", border: "border-blue-200" },
    { id: "renovation", label: "Tiling & Paint", icon: Hammer, color: "bg-emerald-500 hover:bg-emerald-600 text-white", border: "border-emerald-200" },
  ];

  const valueProps = [
    {
      title: "Open 24/7 / Always Ready",
      desc: "Day or night, our team remains on standby. We handle burst pipelines and electrical failures even on public holidays.",
      icon: Clock,
      color: "text-rose-500 bg-rose-50"
    },
    {
      title: "4.9 ⭐ Master Technicians",
      desc: "Our electricians and plumbers are highly vetted, with years of localized troubleshooting experience in Bahrain.",
      icon: Star,
      color: "text-amber-500 bg-amber-50"
    },
    {
      title: "No Hidden Costs",
      desc: "Get crystal-clear upfront price proposals from our Interactive Estimator before any technician sets foot in your house.",
      icon: ShieldCheck,
      color: "text-sky-500 bg-sky-50"
    }
  ];

  const faqs = [
    {
      q: "Do you offer emergency callouts in Riffa or Muharraq?",
      a: "Yes! We serve all major areas in Bahrain including Riffa, Manama, Muharraq, Saar, Janabiya, Juffair, Amwaj, and Adliya. Our localized mobile vans usually arrive within 30 minutes for emergencies."
    },
    {
      q: "What are your charges for minor issues like tap repair or light fixture installation?",
      a: "Our rates are highly transparent. Base repair jobs start at just 8 BHD. You can use our customized Price Estimator tab to get an exact itemized breakdown of labor and materials before booking."
    },
    {
      q: "Are the electrical parts and plumbing pipelines covered by a service guarantee?",
      a: "Absolutely. We specify premium-quality copper wiring, ELCB safety switches, and authentic PPR pipe fittings. All replacement works carry a dedicated workmanship guarantee of up to 6 months."
    }
  ];

  return (
    <div className="space-y-16 py-8">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white">
        {/* Dynamic Abstract Background Lines and light spots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-900/40 via-slate-900/90 to-slate-900"></div>
        
        {/* Underlay decoration banner */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Left text column */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-4 py-1.5 text-xs font-semibold text-amber-400 border border-slate-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Authorized 24 Hours Emergency Service in Bahrain
              </div>

              <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl">
                Plumbing & <br />
                <span className="bg-gradient-to-r from-amber-400 to-sky-400 bg-clip-text text-transparent">
                  Electrical Masters
                </span>
              </h2>

              <p className="max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
                Expert maintenance, plumbing leak sealing, electrical short-circuit resolution, professional tile work, AC maintenance, painting and gypsum board repairs. Transparent upfront estimates & rapid 30-minute arrival guarantee!
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 border border-slate-700">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">4.9 Star Rating</p>
                    <p className="text-xs text-slate-400">73 Google Reviews</p>
                  </div>
                </div>

                <div className="hidden h-8 w-[1px] bg-slate-700 sm:block"></div>

                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 border border-slate-700">
                    <ShieldCheck className="h-5 w-5 text-sky-400" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">Bahrain-Wide Delivery</p>
                    <p className="text-xs text-slate-400">All districts covered</p>
                  </div>
                </div>
              </div>

              {/* Action grid (Mobile responsive first!) */}
              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <a
                  href="tel:+97337990217"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-8 py-4 text-base font-black text-slate-950 shadow-xl shadow-amber-400/20 hover:bg-amber-500 hover:shadow-amber-500/30 active:scale-95 transition-all text-center"
                >
                  <Phone className="h-5 w-5" />
                  Call Emergency: +973 3799 0217
                </a>
                <button
                  onClick={() => setCurrentPage("estimator")}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-800/60 px-8 py-4 text-base font-semibold text-white hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                >
                  Configure Quote Estimate
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
              </div>

            </div>

            {/* Right illustration/interactive visual showcase column */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm rounded-3xl border border-slate-700 bg-slate-950/40 p-6 shadow-2xl backdrop-blur-sm sm:max-w-md">
                
                {/* Embedded verified badge */}
                <div className="absolute -top-3 -right-3 flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-md">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified Business
                </div>

                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-slate-200">24/7 Mobile Dispatch Center</h3>
                  <p className="text-xs text-slate-400">Our vehicle fleet is fully stocked with industrial copper pipes, circuit breakers, backup water pumps, and waterproof tiles.</p>
                  
                  {/* Visual Status Indicator Card */}
                  <div className="rounded-xl bg-slate-900/80 p-4 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">Active Trucks in Area</span>
                      <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[10px] font-bold text-sky-400">Manama Sector</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>Truck #1 (Saar & Janabiya)</span>
                        <span className="font-semibold text-emerald-400">Dispatching</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800">
                        <div className="h-1.5 w-4/5 rounded-full bg-emerald-400 animate-pulse"></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>Truck #2 (Riffa & Isa Town)</span>
                        <span className="font-semibold text-amber-400">At Job Site</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800">
                        <div className="h-1.5 w-full rounded-full bg-amber-400"></div>
                      </div>
                    </div>
                  </div>

                  {/* Immediate Emergency Action Alert */}
                  <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3.5 flex items-start gap-2">
                    <Zap className="h-5 w-5 shrink-0 text-rose-500 animate-bounce" />
                    <div>
                      <p className="text-xs font-bold text-rose-300">Plumbing leak or blackout crisis?</p>
                      <p className="text-[11px] text-slate-400">Skip email forms and touch the big amber button above now to dial our master directly on his phone.</p>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SERVICES QUICK CATEGORY SECTION */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Explore Professional Specialties
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            We operate fully equipped specialty tradesmen. Choose a category below to browse prices and details instantly.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {quickLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectCategory(item.id);
                setCurrentPage("services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all active:scale-95 group cursor-pointer ${item.border}`}
            >
              <div className={`mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-transform group-hover:scale-110`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 group-hover:text-amber-600 transition-colors">
                {item.label}
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">Quick view prices & duration</p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. VALUE PROPOSITION CORE CARDS */}
      <section className="bg-slate-100/60 rounded-3xl p-8 border border-slate-200">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {valueProps.map((prop, idx) => (
            <div key={idx} className="space-y-3">
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl font-bold ${prop.color}`}>
                <prop.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{prop.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{prop.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. REAL BEFORE/AFTER SHOWCASE SIMULATION */}
      <section className="space-y-6">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row">
          <div>
            <h2 className="font-display text-2xl font-black text-slate-950 sm:text-3xl">Workmanship Gallery</h2>
            <p className="text-xs text-slate-600">See some of our actual tile installations, AC servicing and plumbing repairs from the field.</p>
          </div>
          <button 
            onClick={() => setCurrentPage("reviews")}
            className="flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700 cursor-pointer"
          >
            Browse reviews & reviews page
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <img 
              src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=600" 
              alt="Tile Installation Work" 
              className="h-48 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 space-y-1">
              <span className="rounded bg-sky-50 px-2 py-0.5 text-[9px] font-bold text-sky-600 uppercase">Tiles</span>
              <h4 className="text-sm font-bold text-slate-900">Shower Tile Backsplash Alignment</h4>
              <p className="text-xs text-slate-500">Perfect joint sealing, waterproof grouting, and custom corners for a villa in Saar.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600" 
              alt="AC service" 
              className="h-48 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 space-y-1">
              <span className="rounded bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-700 uppercase">Electrical / AC</span>
              <h4 className="text-sm font-bold text-slate-900">Split AC Compressor Overhaul</h4>
              <p className="text-xs text-slate-500">Chemical laundry of coils, capacitor replacement, and refrigerant pressures adjustment.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 sm:col-span-2 lg:col-span-1">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600" 
              alt="Plumbing work" 
              className="h-48 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 space-y-1">
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 uppercase">Plumbing</span>
              <h4 className="text-sm font-bold text-slate-900">Pressure Pump Valve Replacement</h4>
              <p className="text-xs text-slate-500">Replaced low-pressure tank pumps and fixed safety air valve for a residential building roof.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. DYNAMIC FAQS (GREAT FOR SEO!) */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-600 mt-1">Get instant answers about our processes, booking fees, and coverage.</p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
              <h4 className="text-sm font-extrabold text-slate-900 flex items-start gap-1.5">
                <span className="text-amber-500 font-display">Q:</span>
                {faq.q}
              </h4>
              <p className="text-xs leading-relaxed text-slate-600 pl-4 border-l border-slate-200">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
