import React, { useState } from "react";
import { SERVICES_LIST, SERVICE_CATEGORIES, ServiceItem } from "../servicesData";
import { Search, Info, Plus, Check, Star, CornerDownRight, ExternalLink } from "lucide-react";

interface ServicesViewProps {
  selectedCategory: string;
  setSelectedCategory: (catId: string) => void;
  onAddToEstimator: (item: ServiceItem) => void;
  estimatorIds: string[];
}

export default function ServicesView({
  selectedCategory,
  setSelectedCategory,
  onAddToEstimator,
  estimatorIds,
}: ServicesViewProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = SERVICES_LIST.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10 py-6">
      
      {/* Search and Section Header block */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative max-w-2xl space-y-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">
            Services & Repair Directory
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm">
            We cover everything from circuit breaker diagnostics & pipe unclogging to heavy paint coatings & TV installations. Type keywords below to search all specialized tasks immediately.
          </p>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search e.g. short circuit, leak detection, water pump, tile backsplash..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-amber-400 hover:text-amber-300 pointer-events-auto cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category selector grid */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-4">
        {SERVICE_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                isActive
                  ? "bg-sky-600 text-white shadow-sm shadow-sky-600/10"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-850"
              }`}
            >
              {cat.id === "all" ? "🌐" : cat.id === "electrical" ? "⚡" : cat.id === "plumbing" ? "🚰" : cat.id === "ac" ? "❄️" : cat.id === "renovation" ? "🏗️" : "🛠️"}{" "}
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Search results metrics */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <p>
          Showing <b>{filteredServices.length}</b> professional service options
        </p>
        {searchTerm && (
          <p>
            Filter active for &quot;<i>{searchTerm}</i>&quot;
          </p>
        )}
      </div>

      {/* Services Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.length > 0 ? (
          filteredServices.map((service) => {
            const isAddedToEstimator = estimatorIds.includes(service.id);
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                
                {service.popular && (
                  <div className="absolute -top-2.5 right-6 flex items-center gap-1 rounded bg-amber-500 px-2.5 py-0.5 text-[9px] font-black uppercase text-amber-950 tracking-wider shadow-sm">
                    <Star className="h-2.5 w-2.5 fill-current" />
                    Highly Requested
                  </div>
                )}

                <div className="space-y-3">
                  {/* Category Pill tag */}
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        service.category === "electrical"
                          ? "bg-amber-400"
                          : service.category === "plumbing"
                          ? "bg-sky-400"
                          : service.category === "ac"
                          ? "bg-blue-400"
                          : service.category === "renovation"
                          ? "bg-emerald-400"
                          : "bg-slate-400"
                      }`}
                    ></span>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                      {service.category === "electrical"
                        ? "Electrical"
                        : service.category === "plumbing"
                        ? "Plumbing & Liquid"
                        : service.category === "ac"
                        ? "AC Servicing"
                        : service.category === "renovation"
                        ? "Interior Work"
                        : "General Fixing"}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed min-h-[42px]">
                    {service.description}
                  </p>

                  {/* Detail specifications */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 border border-slate-100 text-[11px] text-slate-500">
                    <div>
                      <span className="block font-medium text-slate-400 uppercase tracking-wide text-[9px]">
                        Base Labor Price
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-800">
                        {service.basePriceBhd > 100 || service.basePriceBhd < 10
                          ? `From ${service.basePriceBhd} BHD`
                          : `${service.basePriceBhd} BHD Base`}
                      </span>
                    </div>
                    <div>
                      <span className="block font-medium text-slate-400 uppercase tracking-wide text-[9px]">
                        Avg. Sched Duration
                      </span>
                      <span className="font-semibold text-slate-700">
                        {service.timeEstimate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action footer button */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Info className="h-3.5 w-3.5 text-slate-300" />
                    Upfront Rates
                  </span>

                  <button
                    onClick={() => onAddToEstimator(service)}
                    className={`flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isAddedToEstimator
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-sky-600 text-white shadow-sm shadow-sky-600/10 hover:bg-sky-700 active:scale-95"
                    }`}
                  >
                    {isAddedToEstimator ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        In Estimator
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Add to Estimate
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })
        ) : (
          <div className="text-center py-12 md:col-span-2 lg:col-span-3 text-slate-500 space-y-2">
            <p className="text-base font-bold">No registered matching services found</p>
            <p className="text-xs">Try searching for other words like &quot;switch&quot;, &quot;pipe&quot;, or &quot;paint&quot;.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="mt-3 inline-flex text-xs font-semibold text-sky-600 bg-sky-50 px-3 py-1.5 rounded-lg active:scale-95"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
