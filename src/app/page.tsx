"use client";

import { Leaf, Droplets, Sun, Sparkles, Check, ArrowRight, Plus, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/providers";
import { products as staticProducts, IMAGES, Product } from "@/lib/data";
import { productService } from "@/lib/productService";
import { LiveNotification } from "@/components/LiveNotification";
import { BundleBuilder } from "@/components/BundleBuilder";
import { PremiumGiftBox } from "@/components/PremiumGiftBox";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";

const quizQuestions = [
  {
    q: "How much sunlight does your space get?",
    options: ["Bright & sunny", "Medium light", "Low light corner"],
  },
  {
    q: "How often will you water it?",
    options: ["Every few days", "Once a week", "I tend to forget"],
  },
  {
    q: "What's your style vibe?",
    options: ["Lush & tropical", "Sculptural & bold", "Minimal & quiet"],
  },
];

export default function Home() {
  const { addToCart } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>(staticProducts);

  useEffect(() => {
    productService.getAllProducts().then(data => {
      if (data && data.length > 0) {
        setProducts(data);
      }
    });
  }, []);

  const pickAnswer = (i: number) => {
    const next = [...answers, i];
    setAnswers(next);
    setStep(step + 1);
  };
  const resetQuiz = () => { setStep(0); setAnswers([]); };

  const recommended = products[(answers.length > 0 ? answers.reduce((a, b) => a + b, 0) : 0) % products.length];

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      {/* Decorative glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full opacity-40" style={{ background: "var(--gradient-glow)" }} />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full opacity-30" style={{ background: "var(--gradient-glow)" }} />
      </div>

      {/* Nav */}
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 px-6">
        <div className="relative mx-auto max-w-7xl rounded-[2.5rem] overflow-hidden glass-strong" style={{ boxShadow: "var(--shadow-card)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.hero} alt="Havenly Plants collection" className="absolute inset-0 h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, hsl(145 40% 8% / 0.85) 0%, hsl(145 40% 10% / 0.4) 60%, transparent 100%)" }} />
          <div className="relative z-10 px-8 md:px-16 py-20 md:py-32 max-w-2xl">
            <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-sage animate-fade-up">
              <Leaf className="h-3 w-3" /> New Spring Drop
            </span>
            <h1 className="mt-6 font-serif text-6xl md:text-8xl leading-[0.95] text-gradient animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Havenly<br />Plants
            </h1>
            <p className="mt-6 max-w-md text-base md:text-lg text-muted-foreground animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Curated living sculptures for the modern home. Hand-potted, ethically grown, delivered with care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })} size="lg" className="rounded-full bg-cream text-leaf-deep hover:bg-cream/90 px-8 h-12 font-medium">
                Shop the Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })} size="lg" variant="outline" className="rounded-full glass border-primary/20 hover:bg-secondary h-12 px-8">
                Take the Quiz
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section id="shop" className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-sage">The Collection</p>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl text-cream">Living Companions</h2>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm text-sage hover:text-cream transition">
              View all <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {products.map((p, i) => (
              <article key={p.id} className="group relative overflow-hidden rounded-3xl glass animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <Link href={`/product/${p.slug}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {p.oldPrice && (
                      <span className="absolute top-4 left-4 glass-strong rounded-full px-3 py-1 text-[11px] font-medium text-gold">
                        Save {Math.round((1 - p.price / p.oldPrice) * 100)}%
                      </span>
                    )}
                  </div>
                </Link>
                <button
                  onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, img: p.img })}
                  className="absolute top-4 right-4 h-10 w-10 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-leaf-deep"
                >
                  <Plus className="h-5 w-5" />
                </button>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-lg text-cream">{p.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{p.botanical}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-lg text-sage">${p.price}</span>
                    {p.oldPrice && <span className="block text-xs text-muted-foreground line-through">${p.oldPrice}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Sale */}
      <section id="bundle" className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-[2.5rem] overflow-hidden glass-strong p-8 md:p-12" style={{ background: "var(--gradient-bundle), hsl(140 30% 16% / 0.7)", boxShadow: "var(--shadow-card)" }}>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glow-ring">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMAGES.bundle} alt="Trio plant bundle" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute top-4 left-4 glass-strong rounded-full px-4 py-2 text-xs font-medium text-gold flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3" /> Limited Bundle
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold border border-gold/30">
                  Save 30%
                </span>
                <h2 className="mt-4 font-serif text-4xl md:text-6xl text-gradient leading-[1]">
                  The Trio<br />Bundle Sale
                </h2>
                <p className="mt-4 text-muted-foreground max-w-md">
                  Three of our most-loved plants, perfectly paired in handcrafted ceramic pots. A complete green corner — for less.
                </p>
                <ul className="mt-6 space-y-3">
                  {["3 curated plants in artisan pots", "Free care guide & soil refresh kit", "Carbon-neutral delivery in 48h"].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-cream/90">
                      <span className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-end gap-4">
                  <span className="font-serif text-5xl text-cream">$129</span>
                  <span className="font-serif text-2xl text-muted-foreground line-through mb-1">$186</span>
                </div>
                <Button
                  size="lg"
                  onClick={() => addToCart({ id: 99, name: "The Trio Bundle", price: 129, img: IMAGES.bundle })}
                  className="mt-6 rounded-full bg-gold text-leaf-deep hover:bg-gold/90 h-12 px-8 font-medium"
                >
                  Add Bundle to Cart <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Build Your Own Bundle */}
      <BundleBuilder />

      {/* Premium Gift Box Bundle */}
      <PremiumGiftBox />

      {/* Plant Care Tips */}
      <section id="care" className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-sage">Expert Advice</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl text-cream">Plant Care Made Simple</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Sun, title: "Light Guide", desc: "Most indoor plants thrive in bright, indirect light. East-facing windows are ideal. Avoid harsh midday sun.", color: "text-gold" },
              { icon: Droplets, title: "Watering Tips", desc: "Water when the top inch of soil is dry. Use room-temperature water and ensure pots have proper drainage.", color: "text-primary" },
              { icon: Leaf, title: "Nutrition", desc: "Feed during spring & summer with diluted liquid fertilizer every 2 weeks. Rest in winter — your plants do too.", color: "text-sage" },
            ].map((tip) => (
              <div key={tip.title} className="glass rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300" style={{ boxShadow: "var(--shadow-card)" }}>
                <tip.icon className={`h-8 w-8 ${tip.color} mb-4`} />
                <h3 className="font-serif text-xl text-cream">{tip.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-sage">from our community</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl text-cream">What They Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Amira K.", text: "The plants arrived in perfect condition. Beautiful ceramic pots and the care guide is so helpful!", stars: 5 },
              { name: "Fatima R.", text: "I've ordered twice now. The Trio Bundle is incredible value. My living room looks like a botanical garden!", stars: 5 },
              { name: "Noor S.", text: "Best plant shop I've found online. The quiz matched me with the perfect plant for my dark apartment.", stars: 5 },
            ].map((r) => (
              <div key={r.name} className="glass rounded-3xl p-8" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-cream/90 leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
                <p className="mt-4 text-xs text-sage font-medium">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plant Care Quiz */}
      <section id="quiz" className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-sage">Find Your Match</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl text-cream">The Plant Quiz</h2>
            <p className="mt-3 text-muted-foreground max-w-md mx-auto">Answer three quick questions and we'll suggest the perfect leafy roommate.</p>
          </div>

          <div className="glass-strong rounded-3xl p-8 md:p-12 min-h-[360px] flex flex-col" style={{ boxShadow: "var(--shadow-card)" }}>
            {step < quizQuestions.length ? (
              <>
                <div className="flex items-center gap-2 mb-6">
                  {quizQuestions.map((_, i) => (
                    <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-secondary"}`} />
                  ))}
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-sage">Question {step + 1} of {quizQuestions.length}</p>
                <h3 className="font-serif text-3xl md:text-4xl text-cream mt-3">{quizQuestions[step].q}</h3>
                <div className="mt-8 grid sm:grid-cols-3 gap-3">
                  {quizQuestions[step].options.map((opt, i) => {
                    const Icon = [Sun, Droplets, Leaf][step];
                    return (
                      <button
                        key={opt}
                        onClick={() => pickAnswer(i)}
                        className="group glass rounded-2xl p-5 text-left hover:bg-secondary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
                      >
                        <Icon className="h-5 w-5 text-sage mb-3 group-hover:text-primary transition-colors" />
                        <p className="text-sm text-cream">{opt}</p>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="flex flex-col md:flex-row gap-8 items-center animate-fade-up">
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden glow-ring shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={recommended.img} alt={recommended.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">Your Match</p>
                  <h3 className="font-serif text-4xl text-gradient mt-2">{recommended.name}</h3>
                  <p className="mt-3 text-muted-foreground">A perfect fit for your space and rhythm. Hand-potted and ready to thrive in your home.</p>
                  <div className="mt-5 flex flex-wrap gap-3 justify-center md:justify-start">
                    <Button
                      onClick={() => addToCart({ id: recommended.id, name: recommended.name, price: recommended.price, img: recommended.img })}
                      className="rounded-full bg-cream text-leaf-deep hover:bg-cream/90"
                    >
                      Add to Bag — ${recommended.price}
                    </Button>
                    <Button variant="outline" onClick={resetQuiz} className="rounded-full glass border-primary/20">Retake Quiz</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border/40 mt-10">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-2xl text-cream">Havenly Plants</p>
          <p className="text-sm text-muted-foreground">© 2026 Havenly Plants. Grown with care.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-cream transition">Care Guide</Link>
            <Link href="#" className="hover:text-cream transition">Shipping</Link>
            <Link href="#" className="hover:text-cream transition">Contact</Link>
          </div>
        </div>
      </footer>

      {/* Live purchase notification */}
      <LiveNotification />
    </div>
  );
}
