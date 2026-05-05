"use client";

import { useParams, useRouter } from "next/navigation";
import { products as staticProducts, Product } from "@/lib/data";
import { useCart } from "@/components/providers";
import { productService } from "@/lib/productService";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Check, Star, Sun, Droplets, Leaf, Shield, Truck, RefreshCcw, Plus, Minus } from "lucide-react";
import { useState, useEffect } from "react";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "care" | "reviews">("description");

  const [product, setProduct] = useState<Product | null>(staticProducts.find((p) => p.slug === params.slug) || null);
  const [mainImage, setMainImage] = useState(product?.img || "");
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (params.slug) {
      productService.getProductBySlug(params.slug as string).then(data => {
        if (data) {
          setProduct(data);
          setMainImage(data.img);
        }
      });
    }
    
    productService.getAllProducts().then(data => {
      if (data) {
        setRelatedProducts(data.filter(p => p.slug !== params.slug).slice(0, 3));
      }
    });
  }, [params.slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground">
        <div className="text-center space-y-4">
          <h1 className="font-serif text-4xl text-cream">Plant Not Found</h1>
          <p className="text-muted-foreground">The plant you&apos;re looking for has wandered off.</p>
          <Button onClick={() => router.push("/")} className="rounded-full bg-cream text-leaf-deep hover:bg-cream/90">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, img: product.img, quantity });
  };

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      {/* Decorative glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full opacity-40" style={{ background: "var(--gradient-glow)" }} />
      </div>

      {/* Top Nav */}
      <Navbar />

      {/* Product Content */}
      <main className="pt-20 md:pt-28 pb-12 md:pb-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Column */}
            <div className="space-y-4">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass" style={{ boxShadow: "var(--shadow-card)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={mainImage} src={mainImage} alt={product.name} className="h-full w-full object-cover animate-in fade-in duration-500" />
                {product.oldPrice && (
                  <span className="absolute top-5 left-5 glass-strong rounded-full px-4 py-2 text-xs font-medium text-gold">
                    Save {Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                )}
              </div>
              {/* Thumbnail strip */}
              <div className="grid grid-cols-4 gap-3">
                {[product.img, ...relatedProducts.map(p => p.img)].slice(0, 4).map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setMainImage(img)}
                    className={`aspect-square rounded-xl overflow-hidden cursor-pointer transition-all ${mainImage === img ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`View ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details Column */}
            <div className="flex flex-col">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Link href="/" className="hover:text-cream transition">Home</Link>
                <span>/</span>
                <Link href="/#shop" className="hover:text-cream transition">Shop</Link>
                <span>/</span>
                <span className="text-cream">{product.name}</span>
              </div>

              {/* Title & Price */}
              <p className="text-xs uppercase tracking-[0.25em] text-sage">{product.botanical}</p>
              <h1 className="mt-2 font-serif text-4xl md:text-5xl text-gradient leading-tight">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(42 reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-end gap-3">
                <span className="font-serif text-4xl text-cream">${product.price}</span>
                {product.oldPrice && (
                  <span className="font-serif text-xl text-muted-foreground line-through mb-0.5">${product.oldPrice}</span>
                )}
              </div>

              {/* Features Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 glass rounded-full px-3 py-1.5 text-xs text-sage border border-primary/20">
                    <Check className="h-3 w-3 text-primary" /> {f}
                  </span>
                ))}
              </div>

              {/* Quantity + Add to Cart */}
              <div className="mt-8 flex gap-3">
                <div className="flex items-center glass rounded-full px-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-medium text-cream">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button 
                  size="lg" 
                  onClick={handleAddToCart}
                  className="flex-1 rounded-full bg-cream text-leaf-deep hover:bg-cream/90 h-12 font-medium text-base"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" /> Add to Bag — ${product.price * quantity}
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { icon: Truck, label: "Free Shipping", sub: "Orders over $50" },
                  { icon: Shield, label: "14-Day Guarantee", sub: "Plant health promise" },
                  { icon: RefreshCcw, label: "Easy Returns", sub: "No questions asked" },
                ].map((badge) => (
                  <div key={badge.label} className="glass rounded-xl p-3 text-center">
                    <badge.icon className="h-5 w-5 text-primary mx-auto mb-1.5" />
                    <p className="text-[11px] font-medium text-cream">{badge.label}</p>
                    <p className="text-[10px] text-muted-foreground">{badge.sub}</p>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="mt-10 border-b border-primary/15">
                <div className="flex gap-6">
                  {(["description", "care", "reviews"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 text-sm capitalize transition-colors border-b-2 ${
                        activeTab === tab ? "border-primary text-cream" : "border-transparent text-muted-foreground hover:text-cream"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                {activeTab === "description" && (
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                )}
                {activeTab === "care" && (
                  <div className="space-y-4">
                    {[
                      { icon: Sun, label: "Light", value: product.care.light },
                      { icon: Droplets, label: "Water", value: product.care.water },
                      { icon: Leaf, label: "Difficulty", value: product.care.difficulty },
                    ].map((c) => (
                      <div key={c.label} className="flex items-center gap-3 text-sm">
                        <c.icon className="h-5 w-5 text-sage" />
                        <span className="text-muted-foreground w-20">{c.label}</span>
                        <span className="text-cream">{c.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="space-y-6">
                    {[
                      { name: "Amira K.", text: "Absolutely stunning! Arrived in perfect condition with beautiful packaging.", rating: 5 },
                      { name: "Sarah L.", text: "Perfect size for my shelf. Very healthy and lush. Will buy again!", rating: 5 },
                      { name: "Noor S.", text: "Great quality plant and the pot is gorgeous. Fast shipping too.", rating: 4 },
                    ].map((rev) => (
                      <div key={rev.name} className="glass rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex gap-0.5">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                            ))}
                          </div>
                          <span className="text-xs text-sage font-medium">{rev.name}</span>
                        </div>
                        <p className="text-sm text-cream/80">{rev.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-12 md:mt-20">
            <h2 className="font-serif text-3xl text-cream mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <Link href={`/product/${p.slug}`} key={p.id} className="group relative overflow-hidden rounded-3xl glass">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg text-cream">{p.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.botanical}</p>
                    </div>
                    <span className="font-serif text-lg text-sage">${p.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border/40">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-2xl text-cream">Havenly Plants</p>
          <p className="text-sm text-muted-foreground">© 2026 Havenly Plants. Grown with care.</p>
        </div>
      </footer>
    </div>
  );
}
