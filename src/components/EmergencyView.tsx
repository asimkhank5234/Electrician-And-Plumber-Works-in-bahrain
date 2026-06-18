import React, { useState, useEffect } from "react";
import { AlertOctagon, Phone, Shield, ShieldAlert, ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function EmergencyView() {
  const [criticalArea, setCriticalArea] = useState<"electrical" | "plumbing" | "ac" | "other">("plumbing");
  const [address, setAddress] = useState("");
  const [isFlooding, setIsFlooding] = useState(false);
  const [isSparking, setIsSparking] = useState(false);
  const [liveMins, setLiveMins] = useState(22);

  // Dynamic ticking countdown to increase dramatic urgency
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMins((prev) => {
        if (prev <= 15) return 24;
        return prev - 1;
      });
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  const generateWhatsappUrl = () => {
    let t = `*🚨 URGENT EMERGENCY CALLOUT REQUEST 🚨*\n`;
    t += `====================================\n\n`;
    t += `*Category:* ${criticalArea.toUpperCase()}\n`;
    t += `*Location:* ${address || "Immediate dispatch requested"}\n\n`;
    t += `*Critical Flags Checked:*\n`;
    t += `- Water Active Flooding: ${isFlooding ? "⚠️ YES" : "NO"}\n`;
    t += `- Sparking/Smoke/Fire risk: ${isSparking ? "⚠️ HIGH RISK" : "NO"}\n\n`;
    t += `Please call me back immediately on this number for validation! Our crew is on high alert.`;
    return `https://wa.me/97337990217?text=${encodeURIComponent(t)}`;
  };

  return (
    <div className="space-y-10 py-6">
      
      {/* 1. SOS Emergency Banner Grid */}
      <section className="bg-gradient-to-r from-red-600 via-rose-700 to-amber-700 text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative grid grid-cols-1 md:items-center gap-8 md:grid-cols-12">
          
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/30 px-3.5 py-1 text-xs font-bold text-amber-300 border border-white/10">
              <ShieldAlert className="h-4 w-4 text-amber-400 animate-spin" />
              Live Emergency Room Hotline Open
            </div>

            <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl md:text-5xl leading-none">
              Need Urgent Help? <br />
              <span className="text-amber-300">Live Crew is Ready.</span>
            </h2>

            <p className="text-sm text-rose-100 max-w-lg leading-relaxed">
              Serving immediate 24-hour plumbing, burst pipes, ceiling leaks, complete electrical blackouts, burning sockets, and broken water pumps across all areas in Bahrain.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 border border-white/10 text-xs sm:text-sm font-semibold">
                <Clock className="h-4.5 w-4.5 text-amber-300" />
                Avg Response: <span className="font-mono text-amber-300 ml-1 font-bold">{liveMins} Mins</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 border border-white/10 text-xs sm:text-sm font-semibold">
                <MapPin className="h-4.5 w-4.5 text-sky-300" />
                Bahrain Sector: <span className="text-sky-300 font-bold">100% Fully Active</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <a
              href="tel:+97337990217"
              className="flex items-center justify-center gap-2.5 rounded-2xl bg-white px-6 py-4 text-base font-black text-rose-700 shadow-xl hover:bg-slate-50 active:scale-95 transition-all text-center"
            >
              <Phone className="h-5.5 w-5.5 text-rose-600 animate-bounce" />
              CALL +973 3799 0217
            </a>
            <p className="text-[10px] text-white/70 text-center font-medium">
              Clicking calls the hot standby engineer directly. No robot menus.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Interactive SOS Dispatch Planner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left SOS configuration Planner */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-display text-lg font-black text-slate-900">
              Interactive Dispatch Planner
            </h3>
            <p className="text-xs text-slate-500">
              Filter requirements so your dispatched truck gets loaded with the accurate copper fittings, breakers, or spare motors.
            </p>
          </div>

          <div className="space-y-5">
            
            {/* Category selection */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Select crisis category:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "plumbing", label: "🚽 Plumbing Leak", color: "border-sky-300 hover:bg-sky-50" },
                  { id: "electrical", label: "⚡ Electrical Blackout", color: "border-amber-300 hover:bg-amber-50" },
                  { id: "ac", label: "❄️ AC Shutdown", color: "border-blue-300 hover:bg-blue-50" },
                  { id: "other", label: "🛠️ Other Crisis", color: "border-slate-300 hover:bg-slate-50" },
                ].map((item) => {
                  const isSel = criticalArea === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCriticalArea(item.id as any)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        isSel
                          ? "bg-slate-900 border-slate-900 text-white"
                          : `bg-white text-slate-700 ${item.color}`
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live details checkboxes */}
            <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-xs font-extrabold text-slate-700 block uppercase tracking-wide">
                Critical Safety Indicators:
              </span>

              <div className="space-y-2">
                <label className="flex items-start gap-3 p-2 rounded-lg hover:bg-white transition-all cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isFlooding}
                    onChange={(e) => setIsFlooding(e.target.checked)}
                    className="mt-1 rounded text-red-600 focus:ring-red-500 h-4.5 w-4.5"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Active High-Pressure Flooding?
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Water lines are damaged and leaking actively behind tiles, ceilings, or under kitchen counter cupboards.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-2 rounded-lg hover:bg-white transition-all cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isSparking}
                    onChange={(e) => setIsSparking(e.target.checked)}
                    className="mt-1 rounded text-red-600 focus:ring-red-500 h-4.5 w-4.5"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Sparking, Smoke, or Burn smells?
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Electrical safety breaker (DB box) is showing spark lines, sizzling sounds or shorting fuses.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Address input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Bahrain dispatch address / landmarks:
              </label>
              <input
                type="text"
                placeholder="e.g. Block 322, Road 112, Villa 54 near Saar Mall"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-medium focus:ring-2 focus:ring-red-500 focus:outline-none focus:bg-white text-slate-800 transition-all"
              />
            </div>

            {/* Dispatch action button */}
            <a
              href={generateWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-600 py-3.5 text-xs font-black text-white hover:bg-rose-700 shadow-xl shadow-rose-600/10 active:scale-95 transition-all text-center"
            >
              <AlertOctagon className="h-4 w-4 animate-pulse" />
              LOCK & DISPATCH AMBULATORY CREW VIA WHATSAPP
            </a>

          </div>
        </div>

        {/* Right instructions panel (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-slate-200 rounded-3xl p-6 border border-slate-800 space-y-6">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-3">
              <Shield className="h-4 w-4 text-sky-400" />
              Immediate Survival Guide
            </h4>

            <div className="space-y-4 text-xs">
              
              <div className="space-y-1 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800">
                <span className="text-red-400 font-extrabold block">🚨 For High-volume water leakage:</span>
                <p className="text-slate-400">Locate the main isolation ball valve (usually behind your water meter, or on the rooftop water tank outlet) and turn it 90 degrees to shut off the entire supply line.</p>
              </div>

              <div className="space-y-1 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800">
                <span className="text-amber-400 font-extrabold block">⚡ For Sparking & Burning smell:</span>
                <p className="text-slate-400">Avoid touching any switches or appliance cords. Head straight to your central DB load panel and push the main black/blue master switches (ELCB/RCCB) firmly to the DOWN position.</p>
              </div>

              <div className="space-y-1 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800">
                <span className="text-sky-400 font-extrabold block">❄️ For sudden AC failure in summer:</span>
                <p className="text-slate-400">Do not toggle the thermostat on and off repeatedly. This locks up the system compressor. Shut off the AC isolator switch next to the outdoor compressor unit for 15 minutes before retrying.</p>
              </div>

            </div>

            <div className="pt-2 rounded-xl border border-slate-850 p-4 text-[10px] text-slate-400 leading-normal bg-slate-950/20">
              🛡️ Premium Safety Guarantee: Our technical squad strictly equips protective rubber gloves, insulative goggles, and non-spark tools when operating.
            </div>

          </div>
        </div>

      </section>

    </div>
  );
}
