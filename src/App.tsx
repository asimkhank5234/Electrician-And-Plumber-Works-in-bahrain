/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import ServicesView from "./components/ServicesView";
import EstimatorView from "./components/EstimatorView";
import EmergencyView from "./components/EmergencyView";
import ReviewsView from "./components/ReviewsView";
import { ServiceItem } from "./servicesData";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [estimatorItems, setEstimatorItems] = useState<
    Array<{ service: ServiceItem; quantity: number }>
  >([]);

  // 1. Durably load cart items from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ep_works_estimator_cart");
      if (stored) {
        setEstimatorItems(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to load local storage cart state:", err);
    }
  }, []);

  // Save cart state to localStorage on modifications
  const saveToLocalStorage = (
    items: Array<{ service: ServiceItem; quantity: number }>
  ) => {
    try {
      localStorage.setItem("ep_works_estimator_cart", JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save local storage cart state:", err);
    }
  };

  // 2. Handlers to manipulate estimator items
  const handleAddToEstimator = (addItem: ServiceItem) => {
    setEstimatorItems((prev) => {
      const idx = prev.findIndex((item) => item.service.id === addItem.id);
      let updated;
      if (idx !== -1) {
        // Already in list, increment quantity
        updated = [...prev];
        updated[idx].quantity += 1;
      } else {
        // Add new
        updated = [...prev, { service: addItem, quantity: 1 }];
      }
      saveToLocalStorage(updated);
      return updated;
    });
    // Dynamically transition current page view to focus their quote invoice basket
    setCurrentPage("estimator");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateQuantity = (serviceId: string, qty: number) => {
    setEstimatorItems((prev) => {
      let updated;
      if (qty <= 0) {
        updated = prev.filter((item) => item.service.id !== serviceId);
      } else {
        updated = prev.map((item) =>
          item.service.id === serviceId ? { ...item, quantity: qty } : item
        );
      }
      saveToLocalStorage(updated);
      return updated;
    });
  };

  const handleRemoveItem = (serviceId: string) => {
    setEstimatorItems((prev) => {
      const updated = prev.filter((item) => item.service.id !== serviceId);
      saveToLocalStorage(updated);
      return updated;
    });
  };

  const handleClearEstimator = () => {
    setEstimatorItems([]);
    try {
      localStorage.removeItem("ep_works_estimator_cart");
    } catch (e) {}
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-150 selection:text-slate-950">
      
      {/* 24/7 Mobile Sticky Helpline widget for Mobile optimization */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 md:hidden">
        <a
          href="tel:+97337990217"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-600 text-white shadow-xl hover:bg-rose-700 active:scale-90 transition-all border border-rose-500 animate-bounce"
          title="Direct Telephone Helpline"
        >
          <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
        <a
          href="https://wa.me/97337990217?text=Hello%20Electrician%20and%20Plumber%20Works..."
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 active:scale-90 transition-all border border-emerald-400"
          title="Whatsapp Support"
        >
          <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.448 4.748 1.449 5.485.002 9.948-4.459 9.952-9.947.002-2.661-1.03-5.161-2.903-7.037C16.57 1.745 14.075 1.05 11.42 1.05 5.938 1.05 1.474 5.511 1.47 11c-.001 1.765.467 3.491 1.354 5.02L1.82 20.354l4.827-1.2zm12.355-5.952c-.3-.15-1.77-.875-2.045-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C10.1 7.225 9.5 5.75 9.25 5.15c-.244-.593-.49-.512-.675-.521-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 1.05-.275.975-1.05 4.1-1.05 4.4 0 .3.3.6.65.625.034.002.066.015.1.03 2.125 1.012 3.5 3.175 3.825 3.6.325.425 2.615 4.15 6.325 5.675.88.36 1.57.575 2.11.75.885.28 1.69.24 2.33.145.71-.105 1.77-.725 2.02-1.39.25-.665.25-1.24.175-1.39-.075-.15-.275-.25-.575-.4z"/>
          </svg>
        </a>
      </div>

      {/* Header element */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Dynamic View Area */}
      <main className="flex-grow mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {currentPage === "home" && (
          <HomeView
            setCurrentPage={setCurrentPage}
            onSelectCategory={(catId) => setSelectedCategory(catId)}
          />
        )}

        {currentPage === "services" && (
          <ServicesView
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onAddToEstimator={handleAddToEstimator}
            estimatorIds={estimatorItems.map((item) => item.service.id)}
          />
        )}

        {currentPage === "estimator" && (
          <EstimatorView
            estimatorItems={estimatorItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearEstimator={handleClearEstimator}
            onAddFromList={(service) => {
              setEstimatorItems((prev) => {
                const updated = [...prev, { service, quantity: 1 }];
                saveToLocalStorage(updated);
                return updated;
              });
            }}
          />
        )}

        {currentPage === "emergency" && <EmergencyView />}

        {currentPage === "reviews" && <ReviewsView />}

      </main>

      {/* Footer element */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}
