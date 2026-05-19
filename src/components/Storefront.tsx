import { useState } from "react";
import { useAuth, auth } from "@/lib/auth-store";
import { cart, useCart } from "@/lib/cart-store";
import { PRODUCTS, CATEGORIES, type Category, type Product } from "@/lib/groceries";
import { Leaf, ShoppingBasket, Search, Plus, Minus, X, LogOut, Sparkles } from "lucide-react";

export default function Storefront() {
  const { user } = useAuth();
  if (!user) return <LoginScreen />;
  return <Shop />;
}

function LoginScreen() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || pwd.length < 4) return;
    auth.signIn(email);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-5 bg-background">
      <div className="hidden lg:flex lg:col-span-3 relative overflow-hidden bg-primary text-primary-foreground p-12 flex-col justify-between">
        <div className="flex items-center gap-2 text-lg">
          <Leaf className="h-5 w-5" /> <span className="font-display text-2xl">Verdure</span>
        </div>
        <div className="space-y-6 max-w-lg relative z-10">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] opacity-80">
            <Sparkles className="h-3.5 w-3.5" /> Farm to doorstep, daily
          </p>
          <h1 className="font-display text-6xl leading-[1.05]">
            Groceries that <em className="text-accent not-italic">taste</em> like Sunday morning.
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Hand-picked produce, small-batch dairy, and yesterday-warm bread — delivered before lunch.
          </p>
        </div>
        <div className="text-xs opacity-70">© {new Date().getFullYear()} Verdure Market Co.</div>
        <div aria-hidden className="absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full bg-accent/30 blur-3xl" />
        <div aria-hidden className="absolute right-20 top-20 text-[200px] opacity-20 select-none">🥬</div>
      </div>

      <div className="lg:col-span-2 flex items-center justify-center p-6 sm:p-12">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <div className="lg:hidden flex items-center gap-2 text-primary">
            <Leaf className="h-5 w-5" /> <span className="font-display text-2xl">Verdure</span>
          </div>
          <div>
            <h2 className="font-display text-3xl">{mode === "signin" ? "Welcome back" : "Create account"}</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {mode === "signin" ? "Sign in to start your basket." : "Two seconds and you're shopping."}
            </p>
          </div>

          <div className="space-y-3">
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</span>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@kitchen.com"
                className="mt-1 w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Password</span>
              <input
                type="password" required minLength={4} value={pwd} onChange={(e) => setPwd(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </label>
          </div>

          <button type="submit" className="w-full rounded-lg bg-primary text-primary-foreground py-3 font-medium hover:bg-primary/90 transition">
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>

          <p className="text-sm text-muted-foreground text-center">
            {mode === "signin" ? "New here?" : "Already a regular?"}{" "}
            <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="text-primary font-medium hover:underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

function Shop() {
  const { user } = useAuth();
  const [active, setActive] = useState<Category | "All">("All");
  const [q, setQ] = useState("");

  const list = PRODUCTS.filter(
    (p) => (active === "All" || p.category === active) && p.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-cream/60 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
          <div className="flex items-center gap-2 text-primary">
            <Leaf className="h-5 w-5" /> <span className="font-display text-2xl">Verdure</span>
          </div>
          <div className="relative flex-1 max-w-md ml-auto">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the market…"
              className="w-full pl-9 pr-4 py-2.5 rounded-full border border-input bg-card text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <div className="hidden sm:flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">Hi, <span className="text-foreground font-medium">{user?.name}</span></span>
            <button onClick={() => auth.signOut()} className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_360px] gap-10">
        <section>
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Today at the market</p>
            <h1 className="font-display text-5xl mt-2">Fresh, picked this morning.</h1>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c} onClick={() => setActive(c)}
                className={`px-4 py-1.5 rounded-full text-sm border transition ${
                  active === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-ring"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <p className="text-muted-foreground py-12 text-center">Nothing here. Try another search.</p>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </section>

        <BillingColumn />
      </main>
    </div>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group bg-card border border-border rounded-2xl p-5 hover:border-ring hover:shadow-lg hover:-translate-y-0.5 transition">
      <div className="aspect-square rounded-xl bg-secondary flex items-center justify-center text-7xl mb-4 overflow-hidden">
        <span className="group-hover:scale-110 transition-transform duration-300">{p.emoji}</span>
      </div>
      {p.tag && <span className="inline-block text-[10px] uppercase tracking-wider text-accent font-semibold mb-1">{p.tag}</span>}
      <h3 className="font-medium leading-tight">{p.name}</h3>
      <p className="text-xs text-muted-foreground mt-0.5">per {p.unit}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="font-display text-xl">${p.price.toFixed(2)}</span>
        <button onClick={() => cart.add(p)} className="inline-flex items-center gap-1 text-sm font-medium bg-primary text-primary-foreground rounded-full pl-2.5 pr-3 py-1.5 hover:bg-primary/90">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
    </article>
  );
}

function BillingColumn() {
  const { items } = useCart();
  const lines = Object.values(items);
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const delivery = subtotal > 0 ? (subtotal > 35 ? 0 : 4.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + delivery + tax;

  return (
    <aside className="lg:sticky lg:top-24 self-start bg-card border border-border rounded-2xl overflow-hidden">
      <div className="px-5 py-4 bg-primary text-primary-foreground flex items-center gap-2">
        <ShoppingBasket className="h-5 w-5" />
        <h2 className="font-display text-xl">Your basket</h2>
        <span className="ml-auto text-xs bg-primary-foreground/15 px-2 py-0.5 rounded-full">{lines.length} items</span>
      </div>

      <div className="max-h-[340px] overflow-y-auto divide-y divide-border">
        {lines.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            <div className="text-4xl mb-2">🧺</div>
            Your basket is empty.<br />Pick something fresh.
          </div>
        ) : lines.map(({ product: p, qty }) => (
          <div key={p.id} className="flex items-center gap-3 p-4">
            <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center text-2xl">{p.emoji}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{p.name}</p>
              <p className="text-xs text-muted-foreground">${p.price.toFixed(2)} / {p.unit}</p>
            </div>
            <div className="flex items-center gap-1.5 bg-secondary rounded-full px-1 py-1">
              <button onClick={() => cart.remove(p.id)} className="h-6 w-6 rounded-full hover:bg-background grid place-items-center"><Minus className="h-3 w-3" /></button>
              <span className="text-sm w-5 text-center">{qty}</span>
              <button onClick={() => cart.add(p)} className="h-6 w-6 rounded-full hover:bg-background grid place-items-center"><Plus className="h-3 w-3" /></button>
            </div>
            <button onClick={() => cart.clear(p.id)} className="text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
          </div>
        ))}
      </div>

      <div className="p-5 space-y-2 border-t border-border bg-cream/40">
        <Row label="Subtotal" value={subtotal} />
        <Row label="Delivery" value={delivery} hint={subtotal > 0 && subtotal <= 35 ? "Free over $35" : delivery === 0 && subtotal > 0 ? "Free" : undefined} />
        <Row label="Tax (est.)" value={tax} />
        <div className="h-px bg-border my-2" />
        <div className="flex items-end justify-between">
          <span className="font-display text-lg">Total</span>
          <span className="font-display text-2xl">${total.toFixed(2)}</span>
        </div>
        <button
          disabled={lines.length === 0}
          onClick={() => { alert(`Order placed! Total: $${total.toFixed(2)}`); cart.reset(); }}
          className="w-full mt-3 rounded-lg bg-accent text-accent-foreground py-3 font-medium hover:bg-accent/90 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Checkout
        </button>
        <p className="text-[11px] text-center text-muted-foreground pt-1">Delivery in 90 min · No-contact available</p>
      </div>
    </aside>
  );
}

function Row({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label} {hint && <span className="text-[11px] text-accent ml-1">· {hint}</span>}</span>
      <span className="font-medium">${value.toFixed(2)}</span>
    </div>
  );
}
