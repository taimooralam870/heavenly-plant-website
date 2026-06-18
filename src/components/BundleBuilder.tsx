"use client";

import { useState, useEffect } from "react";
import { Check, Plus, Sparkles, ShoppingBag, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/providers";
import { productService } from "@/lib/productService";
import { Product, BUNDLE_PRICE, MAX_ITEMS, bundleProducts as staticBundleProducts } from "@/lib/data";

export const BundleBuilder = () => {
  const [bundleItems, setBundleItems] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>(staticBundleProducts);
  const { addToCart } = useCart();

  useEffect(() => {
    productService.getAllProducts().then(data => {
      if (data && data.length > 0) {
        // We use the first 4 products for the bundle selection by default
        setProducts(data.slice(0, 4).map(p => ({
          ...p,
          price: Math.round(p.price * 28) // Maintaining the AED conversion logic from data.ts
        })));
      }
    });
  }, []);

  const toggleBundleItem = (id: number) => {
    setBundleItems((prev: number[]) => {
      if (prev.includes(id)) return prev.filter((i: number) => i !== id);
      if (prev.length >= MAX_ITEMS) return prev;
      return [...prev, id];
    });
  };

  const selectedProducts = bundleItems
    .map((id: number) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const originalTotal = selectedProducts.reduce((sum: number, p) => sum + p.price, 0);
  const savings = Math.max(0, originalTotal - BUNDLE_PRICE);
  const isComplete = bundleItems.length === MAX_ITEMS;
  const remaining = MAX_ITEMS - bundleItems.length;

  const handleAddToCart = () => {
    if (selectedProducts.length > 0) {
      addToCart({ 
        id: 888, 
        name: "Custom 3-Plant Bundle", 
        price: BUNDLE_PRICE, 
        img: selectedProducts[0].img 
      });
    }
  };

  return (
    <section id="builder" className="px-6 py-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-[0.25em] text-gold border border-gold/30">
            <Sparkles className="h-3 w-3" /> Build Your Own
          </span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-gradient">Pick Any 3 · Pay {BUNDLE_PRICE} AED</h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Mix and match your favourites. The more you choose, the more you save.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* Product grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {products.map((p) => {
              const selected = bundleItems.includes(p.id);
              return (
                <article
                  key={p.id}
                  className={`group relative overflow-hidden rounded-3xl glass transition-all duration-300 ${
                    selected ? "ring-2 ring-primary shadow-[0_0_40px_hsl(var(--primary)/0.3)]" : "hover:-translate-y-1"
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {selected && (
                      <div className="absolute inset-0 bg-leaf-deep/40 flex items-center justify-center animate-fade-up">
                        <span className="h-14 w-14 rounded-full bg-primary flex items-center justify-center">
                          <Check className="h-7 w-7 text-leaf-deep" strokeWidth={3} />
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 glass-strong rounded-full px-2.5 py-1 text-[10px] font-medium text-gold">
                      {p.price} AED
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-base text-cream truncate">{p.name}</h3>
                    <button
                      onClick={() => toggleBundleItem(p.id)}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "bg-primary text-leaf-deep"
                          : "bg-secondary text-cream hover:bg-primary/30"
                      }`}
                    >
                      {selected ? (
                        <><Check className="h-3 w-3" /> Selected</>
                      ) : (
                        <><Plus className="h-3 w-3" /> Add</>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky summary */}
          <aside className="lg:sticky lg:top-28 self-start">
            <div
              className="glass-strong rounded-3xl p-6"
              style={{ boxShadow: "var(--shadow-card)", background: "var(--gradient-bundle), hsl(140 30% 16% / 0.7)" }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-sage">Your Bundle</p>
              <h3 className="font-serif text-2xl text-cream mt-1">Trio Selection</h3>

              {/* Slots */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {Array.from({ length: MAX_ITEMS }).map((_, i) => {
                  const product = selectedProducts[i];
                  return (
                    <div
                      key={i}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 border-dashed transition-all ${
                        product ? "border-primary/60 border-solid" : "border-primary/20 bg-leaf-deep/30"
                      }`}
                    >
                      {product ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={product.img} alt={product.name} className="h-full w-full object-cover animate-fade-up" />
                          <button
                            onClick={() => toggleBundleItem(product.id)}
                            className="absolute top-1 right-1 h-5 w-5 rounded-full bg-leaf-deep/80 text-cream text-[10px] flex items-center justify-center hover:bg-destructive transition-colors"
                            aria-label="Remove"
                          >
                            ×
                          </button>
                        </>
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-primary/40">
                          <Plus className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-muted-foreground text-center">
                Items Selected · <span className="text-cream font-medium">{bundleItems.length}/{MAX_ITEMS}</span>
              </p>

              <div className="mt-5 pt-5 border-t border-primary/15 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Bundle Price</span>
                  <span className="font-serif text-3xl text-cream">{BUNDLE_PRICE} <span className="text-sm text-sage">AED</span></span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">You Save</span>
                  <span className={`font-medium ${savings > 0 ? "text-gold" : "text-muted-foreground"}`}>
                    {savings > 0 ? `${savings} AED` : "—"}
                  </span>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={!isComplete}
                className={`w-full mt-5 h-12 rounded-full font-medium transition-all ${
                  isComplete
                    ? "bg-gold text-leaf-deep hover:bg-gold/90 shadow-lg"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {isComplete ? (
                  <><ShoppingBag className="h-4 w-4" /> Add Bundle to Cart</>
                ) : (
                  <><Lock className="h-4 w-4" /> Select {remaining} more {remaining === 1 ? "item" : "items"}</>
                )}
              </Button>

              <p className="mt-3 text-[11px] text-center text-muted-foreground">
                🇦🇪 Free delivery across UAE · 14-day plant guarantee
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
