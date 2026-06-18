import React, { useState } from "react";
import { ServiceItem, SERVICES_LIST } from "../servicesData";
import { Trash2, ShoppingBag, Plus, Minus, Copy, Check, FileText, ArrowRight, CornerDownRight } from "lucide-react";

interface EstimatorViewProps {
  estimatorItems: Array<{ service: ServiceItem; quantity: number }>;
  onUpdateQuantity: (serviceId: string, quantity: number) => void;
  onRemoveItem: (serviceId: string) => void;
  onClearEstimator: () => void;
  onAddFromList: (service: ServiceItem) => void;
}

export default function EstimatorView({
  estimatorItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearEstimator,
  onAddFromList,
}: EstimatorViewProps) {
  const [materialTier, setMaterialTier] = useState<"standard" | "premium">("standard");
  const [bahrainDistrict, setBahrainDistrict] = useState("");
  const [remarks, setRemarks] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate prices
  const laborTotal = estimatorItems.reduce(
    (sum, item) => sum + item.service.basePriceBhd * item.quantity,
    0
  );

  // Simulating materials: standard is ~30% of labor, premium is ~55% of labor
  const materialsEstimatorFactor = materialTier === "standard" ? 0.3 : 0.55;
  const materialsTotal = Math.round(laborTotal * materialsEstimatorFactor);
  const totalBhd = laborTotal + materialsTotal;

  // Format Whatsapp message payload
  const generateMessageText = () => {
    let text = `*New Estimate Request from Website*\n`;
    text += `===============================\n\n`;
    text += `*Selected Services:*\n`;
    estimatorItems.forEach((item, index) => {
      text += `${index + 1}. ${item.service.name} (Qty: ${item.quantity}) - ~${item.service.basePriceBhd * item.quantity} BHD\n`;
    });
    text += `\n*Material Tier Preference:* ${
      materialTier === "premium" ? "Premium Duty (Jotun/Berger/PPR Spec)" : "Standard Grade"
    }\n`;
    text += `*Estimated Wages:* ${laborTotal} BHD\n`;
    text += `*Estimated Materials:* ${materialsTotal} BHD\n`;
    text += `*Approximate Total Quote:* *${totalBhd} BHD*\n\n`;
    text += `*Location (Bahrain):* ${bahrainDistrict || "Not specified"}\n`;
    if (remarks) text += `*Additional Notes:* ${remarks}\n`;
    text += `\n_Generated via Electrician and Plumber Works Bahrain_`;
    return encodeURIComponent(text);
  };

  const handleCopyText = () => {
    const backupText = decodeURIComponent(generateMessageText()).replace(/\*/g, "");
    navigator.clipboard.writeText(backupText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const remainingQuickServices = SERVICES_LIST.filter(
    (s) => !estimatorItems.some((e) => e.service.id === s.id)
  ).slice(0, 5); // offer 5 quick additions

  return (
    <div className="space-y-8 py-6">
      
      {/* Header Info Panel */}
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-black text-slate-900 tracking-tight">
          Interactive Cost Estimator
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
          Build a custom home maintenance order list. Configure quantities and material styles in real-time to generate a budget estimate before submitting directly to our technicians.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Estimator items configuration list (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-sky-600" />
                Configure Ordered Tasks ({estimatorItems.length})
              </h3>
              {estimatorItems.length > 0 && (
                <button
                  onClick={onClearEstimator}
                  className="text-xs text-rose-500 hover:text-rose-600 font-bold cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {estimatorItems.length > 0 ? (
              <div className="divide-y divide-slate-100 space-y-4">
                {estimatorItems.map((item) => (
                  <div
                    key={item.service.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 first:pt-0 group"
                  >
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                        {item.service.name}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>Base rate: {item.service.basePriceBhd} BHD</span>
                        <span>•</span>
                        <span>Time: {item.service.timeEstimate}</span>
                      </div>
                    </div>

                    {/* Numeric Quantity Control & Delete */}
                    <div className="flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-1.5 border border-slate-100 self-start sm:self-auto">
                      <div className="flex items-center gap-2 font-mono">
                        <button
                          onClick={() => onUpdateQuantity(item.service.id, item.quantity - 1)}
                          className="h-7 w-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 active:scale-95 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold text-slate-800 w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.service.id, item.quantity + 1)}
                          className="h-7 w-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 active:scale-95 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="h-4 w-[1px] bg-slate-200"></div>

                      <button
                        onClick={() => onRemoveItem(item.service.id)}
                        className="p-1 px-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 active:scale-95 transition-all cursor-pointer"
                        title="Remove service"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 space-y-3">
                <ShoppingBag className="mx-auto h-12 w-12 text-slate-200" />
                <p className="text-xs">Your estimator basket is empty right now.</p>
                <div className="pt-2">
                  <span className="text-[11px] bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-slate-500 inline-block">
                    Tip: Go to the <b>Services</b> tab and click <b>+ Add to Estimate</b>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Additions Suggestions Panel */}
          {remainingQuickServices.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                Quick Add Popular Suggestions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {remainingQuickServices.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => onAddFromList(service)}
                    className="flex items-center justify-between text-left p-3 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 active:scale-98 transition-all group cursor-pointer text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-800 line-clamp-1 group-hover:text-sky-600">
                        {service.name}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Base: {service.basePriceBhd} BHD
                      </p>
                    </div>
                    <Plus className="h-4 w-4 text-sky-500 group-hover:scale-125 transition-transform shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Pricing calculations, address specifications & Call to action dispatch (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6 sticky top-24">
            
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-emerald-600" />
              Summary Estimate Invoice
            </h3>

            {/* Material Grade Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Select Materials Grade Preference:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMaterialTier("standard")}
                  className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    materialTier === "standard"
                      ? "border-sky-500 bg-sky-50 text-sky-700"
                      : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                  }`}
                >
                  <p>Standard Grade</p>
                  <span className="text-[10px] text-slate-400 font-normal">Approx. 30% of labor</span>
                </button>

                <button
                  onClick={() => setMaterialTier("premium")}
                  className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    materialTier === "premium"
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                  }`}
                >
                  <p>Premium Brands</p>
                  <span className="text-[10px] text-amber-700/60 font-normal">Jotun Paint, PPR pipes (+55%)</span>
                </button>
              </div>
            </div>

            {/* Address fields */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Your Location in Bahrain (District):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Riffa Block 912, Saar, Muharraq, Manama Central"
                  value={bahrainDistrict}
                  onChange={(e) => setBahrainDistrict(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none focus:bg-white text-slate-800 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Task details & special instructions (Optional):
                </label>
                <textarea
                  placeholder="Provide details (e.g. high ceiling, 3 bathrooms, broken tap model name)..."
                  rows={2}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none focus:bg-white text-slate-800 transition-all resize-none"
                />
              </div>
            </div>

            {/* Calculations Breakdown list */}
            <div className="space-y-2 pt-2 border-t border-slate-150">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Labor wages ({estimatorItems.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span className="font-mono">{laborTotal} BHD</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Estimated parts & materials</span>
                <span className="font-mono">{materialsTotal} BHD</span>
              </div>
              
              <div className="pt-2 border-t border-dotted border-slate-200">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-800 font-bold text-sm">Estimated Net Invoice</span>
                  <div className="text-right">
                    <span className="font-mono text-2xl font-black text-sky-600 block leading-none">
                      {totalBhd} BHD
                    </span>
                    <span className="text-[10px] text-slate-400">Approx. ${(totalBhd * 2.65).toFixed(0)} USD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action dispatchers */}
            {estimatorItems.length > 0 ? (
              <div className="space-y-2 pt-2">
                <a
                  href={`https://wa.me/97337990217?text=${generateMessageText()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3.5 text-xs font-black text-white shadow-xl shadow-emerald-500/10 hover:bg-emerald-600 hover:shadow-emerald-600/20 active:scale-95 transition-all text-center"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.448 4.748 1.449 5.485.002 9.948-4.459 9.952-9.947.002-2.661-1.03-5.161-2.903-7.037C16.57 1.745 14.075 1.05 11.42 1.05 5.938 1.05 1.474 5.511 1.47 11c-.001 1.765.467 3.491 1.354 5.02L1.82 20.354l4.827-1.2zm12.355-5.952c-.3-.15-1.77-.875-2.045-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C10.1 7.225 9.5 5.75 9.25 5.15c-.244-.593-.49-.512-.675-.521-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 1.05-.275.975-1.05 4.1-1.05 4.4 0 .3.3.6.65.625.034.002.066.015.1.03 2.125 1.012 3.5 3.175 3.825 3.6.325.425 2.615 4.15 6.325 5.675.88.36 1.57.575 2.11.75.885.28 1.69.24 2.33.145.71-.105 1.77-.725 2.02-1.39.25-.665.25-1.24.175-1.39-.075-.15-.275-.25-.575-.4z"/>
                  </svg>
                  Book Instant via WhatsApp
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleCopyText}
                    className="flex items-center justify-center gap-1 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 py-2.5 rounded-xl text-xs font-bold text-slate-700 active:scale-95 transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        Copied Grid!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Estimate
                      </>
                    )}
                  </button>
                  <a
                    href="tel:+97337990217"
                    className="flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-amber-400 py-2.5 rounded-xl text-xs font-bold active:scale-95 transition-all"
                  >
                    Call To Approve
                  </a>
                </div>
              </div>
            ) : (
              <button
                disabled
                className="w-full bg-slate-100 text-slate-400 py-3 rounded-2xl text-xs font-extrabold cursor-not-allowed"
              >
                No Services Selected Yet
              </button>
            )}

            <div className="text-[10px] text-slate-400 leading-relaxed text-center">
              ⚠️ Note: Calculated quotes do not include high-altitude structural rigging or heavy custom replacements. Our dispatcher checks requirements upon phone call validation.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
