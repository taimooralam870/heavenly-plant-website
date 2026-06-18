"use client";

import { useEffect, useState } from "react";
import { X, ShoppingBag, MapPin, ExternalLink } from "lucide-react";
import { products as staticProducts, Product } from "@/lib/data";
import { productService } from "@/lib/productService";
import Link from "next/link";

const customerNames = ["Samrina", "Amira", "Fatima", "Noor", "Layla", "Hessa", "Mariam", "Aisha"];
const locations = ["DHA 8, Lahore", "Downtown Dubai", "Palm Jumeirah", "Al Reem Island", "JVC, Dubai", "Saadiyat Island", "Al Barsha, Dubai", "Sharjah Marina"];
const offers = ["Buy Any 3 Products in 3999 AED", "Trio Bundle Sale — Save 30%", "Spring Drop — Free Delivery", "Carbon-neutral 48h Delivery"];

export const LiveNotification = () => {
  const [show, setShow] = useState(false);
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [current, setCurrent] = useState({ 
    name: customerNames[0], 
    location: locations[0], 
    product: staticProducts[0], 
    offer: offers[0] 
  });
  const [progress, setProgress] = useState(100);
  const [timeAgo, setTimeAgo] = useState(2);

  useEffect(() => {
    productService.getAllProducts().then(data => {
      if (data && data.length > 0) {
        setProducts(data);
      }
    });
  }, []);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let progressInterval: ReturnType<typeof setInterval>;

    const trigger = () => {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const randomName = customerNames[Math.floor(Math.random() * customerNames.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      const randomOffer = offers[Math.floor(Math.random() * offers.length)];
      
      setCurrent({
        name: randomName,
        location: randomLocation,
        product: randomProduct,
        offer: randomOffer
      });
      
      setTimeAgo(Math.floor(Math.random() * 4) + 1);
      setShow(true);
      setProgress(100);

      // Animate progress bar
      const startTime = Date.now();
      const duration = 6000;
      progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
        setProgress(remaining);
        if (remaining <= 0) clearInterval(progressInterval);
      }, 50);

      hideTimer = setTimeout(() => {
        setShow(false);
        clearInterval(progressInterval);
      }, duration);
    };

    const first = setTimeout(trigger, 3000);
    const interval = setInterval(trigger, 12000);
    return () => {
      clearTimeout(first);
      clearTimeout(hideTimer);
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [products]);

  return (
    <div
      className={`fixed bottom-6 left-6 z-[60] transition-all duration-700 ${
        show
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95 pointer-events-none"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative overflow-hidden glass-strong rounded-2xl shadow-2xl border border-primary/20 max-w-[340px]"
           style={{ boxShadow: "0 20px 60px -15px rgba(0,0,0,0.5), 0 0 30px rgba(74,222,128,0.1)" }}>
        {/* Progress bar */}
        <div className="absolute top-0 left-0 h-[2px] bg-primary/60 transition-all duration-100 ease-linear" 
             style={{ width: `${progress}%` }} />

        <Link
          href={`/product/${current.product.slug}`}
          onClick={() => setShow(false)}
          className="flex items-center gap-3 p-3.5 pr-10 hover:bg-secondary/30 transition-colors cursor-pointer"
        >
          {/* Image with pulse ring */}
          <div className="relative h-14 w-14 rounded-xl overflow-hidden shrink-0 ring-2 ring-primary/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.product.img} alt={current.product.name} className="h-full w-full object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-gold flex items-center justify-center ring-2 ring-card">
              <ShoppingBag className="h-2.5 w-2.5 text-leaf-deep" />
            </span>
            {/* Pulse */}
            <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-gold animate-ping opacity-40" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs text-cream leading-tight">
              <span className="font-semibold">{current.name}</span>
              <span className="text-muted-foreground"> purchased</span>
            </p>
            <p className="text-[12px] text-primary font-medium truncate mt-0.5">{current.product.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                <MapPin className="h-2.5 w-2.5" /> {current.location}
              </p>
              <span className="text-[10px] text-muted-foreground">·</span>
              <p className="text-[10px] text-muted-foreground">{timeAgo}m ago</p>
            </div>
          </div>

          <ExternalLink className="absolute top-3 right-8 h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
        </Link>

        {/* Close button */}
        <button
          onClick={(e) => { e.stopPropagation(); setShow(false); }}
          aria-label="Close"
          className="absolute top-2 right-2 h-6 w-6 rounded-full hover:bg-secondary flex items-center justify-center shrink-0 transition-colors"
        >
          <X className="h-3 w-3 text-muted-foreground" />
        </button>

        {/* Offer strip */}
        <div className="px-3.5 pb-2.5 pt-0">
          <p className="text-[10px] text-gold/80 bg-gold/5 rounded-full px-2.5 py-1 text-center border border-gold/10">
            🔥 {current.offer}
          </p>
        </div>
      </div>
    </div>
  );
};
