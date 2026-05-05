"use client";

import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CartDrawer } from "./CartDrawer";
import { products } from "@/lib/data";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === "/";

  const handleScroll = (id: string) => {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${id}`);
    }
    setIsMobileMenuOpen(false);
  };

  const searchResults = searchQuery
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())))
    : [];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[100] px-6 py-4">
        <nav className="glass-strong mx-auto flex max-w-7xl items-center justify-between rounded-full px-6 py-3 shadow-[var(--shadow-card)] border border-primary/20 backdrop-blur-xl bg-background/60">
          <button
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground font-medium">
            <button onClick={() => handleScroll('shop')} className="hover:text-cream transition relative group">Shop<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span></button>
            <button onClick={() => handleScroll('bundle')} className="hover:text-cream transition relative group">Bundles<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span></button>
            <button onClick={() => handleScroll('builder')} className="hover:text-cream transition relative group">Build 3<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span></button>
            <Link href="/" className="font-serif text-lg text-cream tracking-wide cursor-pointer mx-4 hover:scale-105 transition-transform">Havenly Plants</Link>
            <button onClick={() => handleScroll('quiz')} className="hover:text-cream transition relative group">Plant Quiz<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span></button>
            <button onClick={() => handleScroll('care')} className="hover:text-cream transition relative group">Care<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span></button>
          </div>

          {!isHome && (
            <div className="md:hidden">
              <Link href="/" className="font-serif text-lg text-cream tracking-wide">Havenly</Link>
            </div>
          )}
          {isHome && (
            <div className="md:hidden text-center">
              <span className="font-serif text-lg text-cream tracking-wide block leading-none">Havenly<br /><span className="text-[10px] text-primary tracking-widest uppercase">Plants</span></span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>
            <CartDrawer />
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[110] bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className={`absolute top-0 left-0 w-3/4 max-w-sm h-full glass-strong border-r border-primary/20 p-6 flex flex-col transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between mb-10">
            <span className="font-serif text-xl text-cream">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-lg text-cream">
            <button onClick={() => handleScroll('shop')} className="text-left font-serif hover:text-primary transition-colors">Shop Collection</button>
            <button onClick={() => handleScroll('bundle')} className="text-left font-serif hover:text-primary transition-colors">Trio Bundles</button>
            <button onClick={() => handleScroll('builder')} className="text-left font-serif hover:text-primary transition-colors">Build Your Box</button>
            <button onClick={() => handleScroll('quiz')} className="text-left font-serif hover:text-primary transition-colors">Plant Quiz</button>
            <button onClick={() => handleScroll('care')} className="text-left font-serif hover:text-primary transition-colors">Care Guide</button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div className={`fixed inset-0 z-[110] bg-background/95 backdrop-blur-md transition-all duration-300 ${isSearchOpen ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col items-center pt-24 px-6`}>
        <button onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }} className="absolute top-8 right-8 h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors">
          <X className="h-5 w-5" />
        </button>
        <div className="w-full max-w-2xl">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            <input
              autoFocus={isSearchOpen}
              type="text"
              placeholder="Search for plants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-16 sm:h-20 glass-strong rounded-full pl-16 pr-8 text-xl sm:text-2xl text-cream font-serif border-primary/30 focus:border-primary focus:outline-none placeholder:text-muted-foreground/50 transition-colors shadow-2xl"
            />
          </div>

          {searchQuery && (
            <div className="mt-8 grid gap-4 max-h-[60vh] overflow-y-auto pb-8 pr-2 custom-scrollbar">
              {searchResults.length > 0 ? (
                searchResults.map(p => (
                  <Link
                    href={`/product/${p.slug}`}
                    key={p.id}
                    onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                    className="flex items-center gap-4 glass rounded-2xl p-4 hover:border-primary/50 transition-colors group"
                  >
                    <div className="h-16 w-16 rounded-xl overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.img} alt={p.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-cream">{p.name}</h4>
                      <p className="text-sm text-sage">${p.price}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center text-muted-foreground mt-10 font-serif text-xl">No plants found matching "{searchQuery}"</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
