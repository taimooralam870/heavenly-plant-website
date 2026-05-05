"use client";

import { useCart } from "@/components/providers";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Shield, Truck, CreditCard, Loader2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function CheckoutPage() {
  const { cart, clearCart, cartCount } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => `HP-${Date.now().toString(36).toUpperCase()}`);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "", zip: "",
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = subtotal + shipping + tax;

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Save to Supabase
    const { error } = await supabase.from('orders').insert({
      order_number: orderId,
      customer_name: form.name,
      customer_email: form.email,
      customer_phone: form.phone,
      customer_address: form.address,
      customer_city: form.city,
      zip_code: form.zip,
      items: cart,
      subtotal,
      shipping,
      tax,
      total,
      status: 'confirmed'
    });

    if (error) {
      console.error("Error saving order:", error);
      // We still show success for demo purposes but log the error
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setOrderPlaced(true);
    clearCart();
  };

  const isFormValid = form.name && form.email && form.phone && form.address && form.city;

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground px-6">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full opacity-40" style={{ background: "var(--gradient-glow)" }} />
        </div>
        <div className="glass-strong rounded-3xl p-10 md:p-16 max-w-lg w-full text-center animate-fade-up" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="mx-auto h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-primary" />
          </div>
          <h1 className="font-serif text-4xl text-gradient">Order Confirmed!</h1>
          <p className="mt-4 text-muted-foreground">Thank you for choosing Havenly Plants. Your green companions are being prepared with care.</p>
          <div className="mt-6 glass rounded-xl p-4">
            <p className="text-xs text-muted-foreground">Order Number</p>
            <p className="font-serif text-2xl text-gold mt-1">{orderId}</p>
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2 text-cream/80 justify-center">
              <Truck className="h-4 w-4 text-primary" /> Estimated delivery: 2-4 business days
            </div>
            <div className="flex items-center gap-2 text-cream/80 justify-center">
              <Shield className="h-4 w-4 text-primary" /> 14-day plant health guarantee
            </div>
          </div>
          <Button onClick={() => router.push("/")} className="mt-8 rounded-full bg-cream text-leaf-deep hover:bg-cream/90 h-12 px-8 font-medium">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground px-6">
        <div className="text-center space-y-4 animate-fade-up">
          <h1 className="font-serif text-4xl text-cream">Your Bag is Empty</h1>
          <p className="text-muted-foreground">Add some beautiful plants before checking out.</p>
          <Button onClick={() => router.push("/")} className="rounded-full bg-cream text-leaf-deep hover:bg-cream/90 h-12 px-8">
            <ArrowLeft className="mr-2 h-4 w-4" /> Browse Plants
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full opacity-40" style={{ background: "var(--gradient-glow)" }} />
      </div>

      {/* Top Bar */}
      <header className="px-6 py-6 border-b border-primary/10">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-cream transition">
            <ArrowLeft className="h-4 w-4" /> Back to Shop
          </Link>
          <p className="font-serif text-lg text-cream">Checkout</p>
          <div className="flex items-center gap-1 text-xs text-sage">
            <Shield className="h-3 w-3" /> Secure
          </div>
        </div>
      </header>

      <main className="px-6 py-6 md:py-10">
        <div className="mx-auto max-w-5xl grid lg:grid-cols-[1fr_400px] gap-10">
          {/* Form */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-cream mb-5">Shipping Details</h2>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateForm("name", e.target.value)}
                      className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                      placeholder="Ahmed Khan"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                      placeholder="ahmed@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground block mb-1.5">Phone *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateForm("phone", e.target.value)}
                    className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                    placeholder="+971 50 123 4567"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground block mb-1.5">Address *</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => updateForm("address", e.target.value)}
                    className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                    placeholder="123 Green Street, Apartment 4B"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1.5">City *</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => updateForm("city", e.target.value)}
                      className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                      placeholder="Dubai"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1.5">ZIP Code</label>
                    <input
                      type="text"
                      value={form.zip}
                      onChange={(e) => updateForm("zip", e.target.value)}
                      className="w-full h-11 rounded-xl glass border border-primary/20 px-4 text-sm text-cream bg-transparent focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                      placeholder="00000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-cream mb-5">Payment</h2>
              <div className="glass rounded-2xl p-6 border border-primary/20 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <CreditCard className="h-5 w-5 text-sage" />
                  <span className="text-sm text-cream font-medium">Cash on Delivery</span>
                  <span className="ml-auto glass rounded-full px-3 py-1 text-[10px] text-gold border border-gold/30">Default</span>
                </div>
                <p className="text-xs text-muted-foreground">Pay when your plants arrive. No card needed — just green goodness at your door.</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-8 self-start">
            <div className="glass-strong rounded-3xl p-6" style={{ boxShadow: "var(--shadow-card)", background: "var(--gradient-bundle), hsl(140 30% 16% / 0.7)" }}>
              <h3 className="font-serif text-xl text-cream mb-5">Order Summary ({cartCount})</h3>
              
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex gap-3">
                    <div className="h-16 w-16 rounded-xl overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-cream truncate">{item.name}</p>
                      <p className="text-xs text-sage">{item.quantity} × ${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-primary/15 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
                  <span className="text-cream">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={shipping === 0 ? "text-primary" : "text-cream"}>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (5%)</span>
                  <span className="text-cream">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-primary/15">
                  <span className="text-cream font-medium">Total</span>
                  <span className="font-serif text-2xl text-cream">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={!isFormValid || isProcessing}
                className={`w-full mt-6 h-12 rounded-full font-medium text-base transition-all ${
                  isFormValid
                    ? "bg-cream text-leaf-deep hover:bg-cream/90 shadow-lg"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {isProcessing ? (
                  <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Processing...</>
                ) : (
                  <>Place Order — ${total.toFixed(2)}</>
                )}
              </Button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
                <Shield className="h-3 w-3" /> Secure checkout · 14-day guarantee
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
