"use client";

import { useState } from "react";
import { Check, ShoppingBag, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/providers";

const POT_OPTIONS = [
  { id: 1, name: "Ivory Ceramic", img: "/assets/plant-1.jpg" },
  { id: 2, name: "Midnight Slate", img: "/assets/plant-2.jpg" },
  { id: 3, name: "Terracotta Classic", img: "/assets/plant-3.jpg" },
  { id: 4, name: "Azure Glaze", img: "/assets/plant-4.jpg" },
  { id: 5, name: "Slate Matte", img: "/assets/plant-5.jpg" },
];

const PLANT_OPTIONS = [
  { id: 1, name: "Heart Leaf", img: "/assets/plant-6.jpg" },
  { id: 2, name: "Snake Plant", img: "/assets/plant-1.jpg" },
  { id: 3, name: "Calathea Rose", img: "/assets/plant-2.jpg" },
  { id: 4, name: "Emerald Ficus", img: "/assets/plant-3.jpg" },
  { id: 5, name: "Lush Monstera", img: "/assets/plant-4.jpg" },
];

const CARE_OPTIONS = [
  { id: 1, name: "Gold Mist Bottle", img: "/assets/plant-5.jpg" },
  { id: 2, name: "Stainless Shears", img: "/assets/plant-6.jpg" },
  { id: 3, name: "Organic Liquid", img: "/assets/plant-1.jpg" },
  { id: 4, name: "Polished Rocks", img: "/assets/plant-2.jpg" },
  { id: 5, name: "Soil Refresh", img: "/assets/plant-3.jpg" },
];

export const PremiumGiftBox = () => {
  const { addToCart } = useCart();
  const [selectedPot, setSelectedPot] = useState(POT_OPTIONS[0]);
  const [selectedPlant, setSelectedPlant] = useState(PLANT_OPTIONS[0]);
  const [selectedCare, setSelectedCare] = useState(CARE_OPTIONS[0]);

  const [mainImg, setMainImg] = useState("/assets/bundle.jpg");

  const handleAddToCart = () => {
    // Shamil karein details takay order mein nazar ayen
    const detailName = `${selectedPot.name}, ${selectedPlant.name}, ${selectedCare.name}`;

    addToCart({
      id: 777 + Math.random(), // Unique ID per selection
      name: `Signature Bundle: ${detailName}`,
      price: 3499,
      img: mainImg,
      quantity: 1
    });
  };

  return (
    <section id="custom-bundle" className="px-6 py-20 bg-background relative border-y border-primary/10">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_520px] gap-16 lg:gap-24 items-start">

          {/* Left Side: Sticky Image Gallery */}
          <div className="lg:sticky lg:top-32 h-fit space-y-8">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden glass shadow-card group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mainImg}
                alt="Signature Box"
                className="h-full w-full object-cover transition-all duration-700"
              />
              <div className="absolute top-8 left-8 glass-strong rounded-full px-5 py-2 text-[10px] font-serif italic text-gold flex items-center gap-2 shadow-2xl">
                <Sparkles className="h-4 w-4" /> Customized Bundle
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {[mainImg, selectedPot.img, selectedPlant.img, selectedCare.img].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImg(img)}
                  className={`relative h-24 w-24 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${mainImg === img ? "border-gold shadow-glow" : "border-white/5 opacity-50 hover:opacity-100"
                    }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="Thumb" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Scrollable Information */}
          <div className="flex flex-col pt-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-gold text-gold" />)}
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-sage font-bold">Over 5,000 Boxes Shipped</span>
            </div>

            <h2 className="font-serif text-5xl md:text-6xl text-gradient leading-tight mb-6">
              Signature<br />Plant Gift Box
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-xl font-sans">
              Take full control of your plant gift. Select the pot that matches their decor, the plant that fits their vibe, and the care tools they&apos;ll actually use.
            </p>

            <div className="flex items-center gap-6 mb-12">
              <span className="font-serif text-5xl text-cream">$349</span>
              <div className="flex flex-col">
                <span className="text-[10px] text-gold uppercase tracking-[0.2em] font-black">Limited Bundle Price</span>
                <span className="text-xl text-muted-foreground/30 line-through font-serif">$469</span>
              </div>
            </div>

            {/* Selection Areas */}
            <div className="space-y-6">

              {/* Category 1 */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-sage flex items-center justify-between">
                  Step 1: Choose Pot <span className="text-gold font-serif italic normal-case text-lg font-normal">{selectedPot.name}</span>
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {POT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { setSelectedPot(opt); setMainImg(opt.img); }}
                      className={`relative h-32 w-32 rounded-[2.5rem] overflow-hidden shrink-0 border-2 transition-all ${selectedPot.id === opt.id ? "border-gold ring-8 ring-gold/5 shadow-glow" : "border-white/5 opacity-70 hover:opacity-100"
                        }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={opt.img} alt={opt.name} className="h-full w-full object-cover" />
                      {selectedPot.id === opt.id && (
                        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category 2 */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-sage flex items-center justify-between">
                  Step 2: Large Plant <span className="text-gold font-serif italic normal-case text-lg font-normal">{selectedPlant.name}</span>
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {PLANT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { setSelectedPlant(opt); setMainImg(opt.img); }}
                      className={`relative h-32 w-32 rounded-[2.5rem] overflow-hidden shrink-0 border-2 transition-all ${selectedPlant.id === opt.id ? "border-gold ring-8 ring-gold/5 shadow-glow" : "border-white/5 opacity-70 hover:opacity-100"
                        }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={opt.img} alt={opt.name} className="h-full w-full object-cover" />
                      {selectedPlant.id === opt.id && (
                        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category 3 */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-sage flex items-center justify-between">
                  Step 3: Care Kit <span className="text-gold font-serif italic normal-case text-lg font-normal">{selectedCare.name}</span>
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {CARE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { setSelectedCare(opt); setMainImg(opt.img); }}
                      className={`relative h-32 w-32 rounded-[2.5rem] overflow-hidden shrink-0 border-2 transition-all ${selectedCare.id === opt.id ? "border-gold ring-8 ring-gold/5 shadow-glow" : "border-white/5 opacity-70 hover:opacity-100"
                        }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={opt.img} alt={opt.name} className="h-full w-full object-cover" />
                      {selectedCare.id === opt.id && (
                        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Add to Cart */}
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="mt-16 w-full rounded-full bg-gold text-white hover:bg-cream hover:text-leaf-deep h-16 font-bold text-xl shadow-card transition-all hover:-translate-y-1"
            >
              <ShoppingBag className="mr-3 h-6 w-6" /> Complete & Add to Bag
            </Button>

          </div>

        </div>
      </div>
    </section>
  );
};
