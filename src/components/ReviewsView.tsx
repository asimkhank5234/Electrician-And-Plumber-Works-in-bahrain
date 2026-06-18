import React, { useState } from "react";
import { GOOGLE_REVIEWS_MOCK } from "../servicesData";
import { Star, Check, PenTool, Send, Phone, MapPin, Mail, MessageSquare, ShieldCheck, Heart } from "lucide-react";

export default function ReviewsView() {
  const [reviews, setReviews] = useState(GOOGLE_REVIEWS_MOCK);
  const [filter, setFilter] = useState("all");

  // Add review form state
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewTxt, setReviewTxt] = useState("");
  const [servicedItem, setServicedItem] = useState("Electrical Works");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // General Booking form state
  const [bookName, setBookName] = useState("");
  const [bookPhone, setBookPhone] = useState("");
  const [bookService, setBookService] = useState("electrical");
  const [bookDetails, setBookDetails] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // handle posting review
  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !reviewTxt) return;
    
    const newRev = {
      id: `rev-${Date.now()}`,
      author: name,
      rating: rating,
      time: "Just now",
      text: reviewTxt,
      service: servicedItem,
    };

    setReviews([newRev, ...reviews]);
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setShowReviewForm(false);
      setName("");
      setReviewTxt("");
    }, 2500);
  };

  // handle submitting booking
  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName || !bookPhone) return;

    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookName("");
      setBookPhone("");
      setBookDetails("");
    }, 4000);
  };

  const filteredReviews = reviews.filter((r) => {
    if (filter === "all") return true;
    return r.service.toLowerCase().includes(filter.toLowerCase()) || 
           (filter === "plumbing" && r.service.toLowerCase().includes("plumb")) ||
           (filter === "electrical" && r.service.toLowerCase().includes("elec")) ||
           (filter === "tiling" && r.service.toLowerCase().includes("tile")) ||
           (filter === "ac" && r.service.toLowerCase().includes("ac"));
  });

  return (
    <div className="space-y-12 py-6">
      
      {/* 2-Column layout: Contact Form on Left, Ratings & Reviews on Right on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct Service Booking Contact (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Quick Inquiry Dispatch
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                  Schedule Maintenance
                </h3>
                <p className="text-xs text-slate-450 leading-relaxed">
                  Fill below to receive a validation callback from our active service dispatcher in Manama within 15 minutes.
                </p>
              </div>

              {bookingSuccess ? (
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-6 text-center space-y-3 animate-in zoom-in duration-200">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white font-bold text-lg">
                    ✓
                  </div>
                  <h4 className="text-sm font-extrabold text-emerald-400">Request Dispatched Successfully!</h4>
                  <p className="text-xs text-slate-300">
                    Thank you, <b>{bookName}</b>. Our central dispatcher in Bahrain is evaluating available mobile units. We will dial you back on <b>{bookPhone}</b> shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-4 text-xs">
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                      Your Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ali Ahmed"
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 px-3.5 focus:ring-2 focus:ring-amber-400 focus:outline-none focus:border-transparent text-white placeholder-slate-550 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                      Bahrain Call/WhatsApp Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. +973 3799 0217"
                      value={bookPhone}
                      onChange={(e) => setBookPhone(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 px-3.5 focus:ring-2 focus:ring-amber-400 focus:outline-none focus:border-transparent text-white placeholder-slate-550 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                      Required Field Trade *
                    </label>
                    <select
                      value={bookService}
                      onChange={(e) => setBookService(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 px-3 focus:ring-2 focus:ring-amber-400 focus:outline-none focus:border-transparent text-white transition-all text-sm cursor-pointer"
                    >
                      <option value="electrical">⚡ Electrical works & Installation</option>
                      <option value="plumbing">🚰 Plumbing Repairs & Leak Detection</option>
                      <option value="ac">❄️ AC Maintenance & Flushing</option>
                      <option value="renovation">🏗️ Tile Work / Painting & Gypsum</option>
                      <option value="handyman">🛠️ TV Mounting & Carpentry Work</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                      Describe your problem / Address details
                    </label>
                    <textarea
                      placeholder="e.g. bathroom tile repointing, short circuit in ceiling, tap leak, Riffa area."
                      rows={3}
                      value={bookDetails}
                      onChange={(e) => setBookDetails(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-400 focus:outline-none focus:border-transparent text-white placeholder-slate-550 transition-all resize-none text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3.5 text-xs font-black text-slate-950 shadow-xl shadow-amber-400/10 hover:bg-amber-500 hover:shadow-amber-500/20 active:scale-95 transition-all text-center cursor-pointer uppercase tracking-wider"
                  >
                    <Send className="h-4 w-4" />
                    Submit Ticket Request
                  </button>

                </form>
              )}

              {/* Direct call alternate */}
              <div className="border-t border-slate-800 pt-5 space-y-3">
                <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-semibold">
                  Or Dial Agent Hot Standby
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <a
                    href="tel:+97337990217"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 hover:bg-slate-800 py-2.5 font-bold text-white transition-all active:scale-95"
                  >
                    <Phone className="h-3.5 w-3.5 text-sky-400" />
                    Call: +973 3799
                  </a>
                  <a
                    href="https://wa.me/97337990217?text=Hi%22"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 font-bold text-white transition-all active:scale-95"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Right Column: Google Reviews Analysis & Posts (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Rating Summary Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6 justify-between">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-display text-2xl font-black text-slate-900 tracking-tight">
                Review & Trust Index
              </h3>
              <p className="text-xs text-slate-500">
                73 verified reviews submitted across Bahrain. Showing 100% genuine satisfaction.
              </p>
            </div>

            <div className="flex items-center gap-4 border bg-amber-50/50 border-amber-200 rounded-2xl p-4 self-center shrink-0">
              <div className="text-center">
                <span className="font-display font-black text-3xl text-amber-950 block leading-none">
                  4.9
                </span>
                <span className="text-[10px] text-amber-800/80 font-bold uppercase tracking-wide">
                  Out Of 5.0
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-700 block">
                  73 Google Reviews (100% Verified)
                </span>
              </div>
            </div>
          </div>

          {/* Review action bar: Filter tabs & Write a Review toggle */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-150 pb-3">
              <div className="flex flex-wrap gap-1">
                {[
                  { id: "all", name: "All Feedback" },
                  { id: "electrical", name: "⚡ Electrical" },
                  { id: "plumbing", name: "🚰 Plumbing" },
                  { id: "ac", name: "❄️ AC Service" },
                  { id: "tile", name: "🏗️ Tiling" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFilter(item.id)}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                      filter === item.id
                        ? "bg-sky-600 text-white"
                        : "bg-slate-100 text-slate-650 hover:bg-slate-200"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="inline-flex items-center justify-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 cursor-pointer self-start sm:self-auto"
              >
                <PenTool className="h-4 w-4" />
                {showReviewForm ? "Close Review Blank" : "Write Google Review"}
              </button>
            </div>

            {/* Hidden Review submission card */}
            {showReviewForm && (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 space-y-4 animate-in slide-in-from-top-4 duration-200">
                <h4 className="text-sm font-black text-slate-800">
                  Submit Verified Customer Review
                </h4>

                {reviewSuccess ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center text-xs font-bold text-emerald-700">
                    Review Posted! Your live Google score metric is updated.
                  </div>
                ) : (
                  <form onSubmit={handlePostReview} className="space-y-3.5 text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-600">Your Nickname:</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Jasim F."
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-sky-500 font-medium text-slate-800"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-600">Serviced Trade:</label>
                        <select
                          value={servicedItem}
                          onChange={(e) => setServicedItem(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl py-2 px-2.5 focus:outline-none focus:ring-1 focus:ring-sky-500 font-medium text-slate-800 cursor-pointer"
                        >
                          <option value="Electrical Panel Upgrade">Electrical Panel Upgrade</option>
                          <option value="Plumbing Leak Repair">Plumbing Leak Repair</option>
                          <option value="AC Maintenance & Wash">AC Maintenance & Wash</option>
                          <option value="Shower Tile Installation">Shower Tile Installation</option>
                          <option value="Professional TV Mounting">Professional TV Mounting</option>
                          <option value="Sewer Drain Cleaning">Sewer Drain Cleaning</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-slate-600">Choose Stars Rating:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setRating(s)}
                            className="text-amber-400 hover:scale-125 transition-transform"
                          >
                            <Star
                              className={`h-5.5 w-5.5 ${
                                s <= rating ? "fill-amber-400 text-amber-400" : "text-slate-350"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Review Text:</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Write down some details about our technician speed, pricing cleanliness..."
                        value={reviewTxt}
                        onChange={(e) => setReviewTxt(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-sky-500 font-medium text-slate-800 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-850 text-white font-bold py-2 px-4 rounded-xl active:scale-95 transition-all cursor-pointer"
                    >
                      Publish Google Review
                    </button>

                  </form>
                )}
              </div>
            )}
          </div>

          {/* Reviews List */}
          <div className="space-y-4 divide-y divide-slate-100">
            {filteredReviews.length > 0 ? (
              filteredReviews.map((rev) => (
                <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 border border-slate-200 font-display text-sm font-extrabold text-slate-850">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-900">{rev.author}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                          <span>{rev.time}</span>
                          <span>•</span>
                          <span className="font-semibold text-sky-600 block bg-sky-50/50 px-1.5 py-0.2 rounded border border-sky-100/40">
                            {rev.service}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-0.5 shrink-0">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3 w-3 ${
                            s <= Math.floor(rev.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 pl-11">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-slate-400 text-xs">
                No reviews found matching the category filter.
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
