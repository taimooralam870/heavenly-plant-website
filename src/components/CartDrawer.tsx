"use client";

import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "./providers";
import { Button } from "./ui/button";
import Link from "next/link";

export const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, cartCount, isCartOpen, setCartOpen } = useCart();

  const totalPrice = cart.reduce((sum: number, item) => sum + (item.price * item.quantity), 0);

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetTrigger asChild>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary transition-colors">
          <ShoppingBag className="h-4 w-4" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-leaf-deep animate-in zoom-in">
              {cartCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md glass-strong border-l border-primary/20 bg-background/95 backdrop-blur-xl p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-serif text-2xl text-cream flex items-center gap-2">
              Your Bag <span className="text-sm font-sans text-sage">({cartCount} items)</span>
            </SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground">
                <ShoppingBag className="h-10 w-10" />
              </div>
              <div>
                <p className="font-serif text-xl text-cream">Your bag is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Looks like you haven&apos;t added any green friends yet.</p>
              </div>
              <Button onClick={() => setCartOpen(false)} variant="outline" className="rounded-full glass border-primary/20">
                Continue Shopping
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group animate-fade-up">
                <div className="relative h-24 w-24 rounded-2xl overflow-hidden shrink-0 glass">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-lg text-cream leading-tight">{item.name}</h4>
                      <p className="text-sm text-sage mt-1">${item.price}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center glass rounded-full px-1">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium text-cream">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-cream">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-primary/10 bg-leaf-deep/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-serif text-2xl text-cream">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-muted-foreground text-center">Shipping and taxes calculated at checkout</p>
            <Link href="/checkout" onClick={() => setCartOpen(false)}>
              <Button className="w-full rounded-full bg-cream text-leaf-deep hover:bg-cream/90 h-12 font-medium text-base shadow-lg">
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
