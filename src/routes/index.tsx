import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ShoppingCart, Plus, Minus, X } from "lucide-react";
import heroImg from "@/assets/hero-popsicles.jpg";
import frutasImg from "@/assets/picoles-frutas.jpg";
import zeroImg from "@/assets/zero-acucar.jpg";
import premiumImg from "@/assets/premium.jpg";
import sorvetesImg from "@/assets/sorvetes.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fruto de Goiás — Picolés, Sorvetes e Açaí" },
      { name: "description", content: "Picolés, sorvetes e açaí com até 90% de frutas frescas. Linhas tradicional, zero açúcar e premium." },
      { property: "og:title", content: "Fruto de Goiás" },
      { property: "og:description", content: "Sabor de fruta de verdade em cada mordida." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Index,
});

type Product = {
  img: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  price: string;
  unit: string;
  id: string;
  priceValue: number;
  byWeight?: boolean;
};

const products: Product[] = [
  {
    id: "frutas",
    img: frutasImg,
    tag: "Linha Tradicional",
    tagColor: "var(--mango)",
    title: "Picolés de Fruta",
    description: "Até 90% de polpa de fruta fresca. Manga, maracujá, morango, caju, cajá, graviola — direto do cerrado.",
    price: "R$ 10,00",
    unit: "un",
    priceValue: 10,
  },
  {
    id: "zero",
    img: zeroImg,
    tag: "Zero Açúcar",
    tagColor: "var(--leaf)",
    title: "Picolé Zero Açúcar",
    description: "Toda a cremosidade e sabor sem adição de açúcar. Adoçados naturalmente — leves, refrescantes e do jeito que você merece.",
    price: "R$ 12,00",
    unit: "un",
    priceValue: 12,
  },
  {
    id: "premium",
    img: premiumImg,
    tag: "Linha Premium",
    tagColor: "var(--acai)",
    title: "Picolé Premium",
    description: "Pistache puro, pistache com ninho, chocolate belga e castanhas selecionadas. Cremosidade de outro nível.",
    price: "R$ 15,00",
    unit: "un",
    priceValue: 15,
  },
  {
    id: "sorvete",
    img: sorvetesImg,
    tag: "Self-service",
    tagColor: "var(--mango)",
    title: "Sorvetes & Açaí por Kg",
    description: "Monte seu pote: mais de 30 sabores de sorvetes cremosos e açaí premium. Vendido por quilo.",
    price: "R$ 89,90",
    unit: "kg",
    priceValue: 89.9,
    byWeight: true,
  },
];

type Store = {
  name: string;
  address: string;
  phone: string;
  handle: string;
  featured?: boolean;
  note?: string;
};

const stores: Store[] = [
  {
    name: "Palmas — TO",
    address: "Centro de Taquaralto, na Rua do Sol Magazine, atrás do Gigante",
    phone: "(63) 3000-0000",
    handle: "@frutodegoiaspalmas",
    featured: true,
    note: "Loja destaque",
  },
  {
    name: "Mauá — Matriz",
    address: "Av. Dom José Gaspar, 430",
    phone: "(11) 3593-1159",
    handle: "@frutosdegoiasmauaofc",
  },
  {
    name: "Ribeirão Pires",
    address: "Rod. Índio Tibiriçá, 2254 — Ouro Fino",
    phone: "(11) 96306-0947",
    handle: "@frutosdegoiasribeiraopires",
  },
  {
    name: "São Bernardo do Campo",
    address: "Rua Frei Gaspar, 10 — Centro",
    phone: "(11) 4129-0758",
    handle: "@frutossbc",
  },
  {
    name: "Diadema",
    address: "Av. Sete de Setembro — Centro",
    phone: "(11) 4055-2200",
    handle: "@frutosdegoiasdiadema",
  },
  {
    name: "Vila Matilde — SP",
    address: "Rua Tapaiúna, 151",
    phone: "(11) 2606-8800",
    handle: "@frutosdegoiasvilamatilde",
  },
  {
    name: "Goiânia — GO",
    address: "Avenida T-9, Setor Bueno",
    phone: "(62) 3251-9090",
    handle: "@frutodegoiasgo",
  },
];

function Index() {
  type CartItem = { key: string; productId: string; title: string; unitLabel: string; price: number; qty: number; grams?: number };
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [weightProduct, setWeightProduct] = useState<Product | null>(null);
  const [grams, setGrams] = useState(300);

  const formatBRL = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  const addPicole = (p: Product) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.key === p.id);
      if (i >= 0) {
        const next = [...c];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return next;
      }
      return [...c, { key: p.id, productId: p.id, title: p.title, unitLabel: "un", price: p.priceValue, qty: 1 }];
    });
    setCartOpen(true);
  };

  const openWeight = (p: Product) => {
    setWeightProduct(p);
    setGrams(300);
  };

  const confirmWeight = () => {
    if (!weightProduct) return;
    const price = (grams / 1000) * weightProduct.priceValue;
    const key = `${weightProduct.id}-${grams}-${Date.now()}`;
    setCart((c) => [...c, { key, productId: weightProduct.id, title: `${weightProduct.title} (${grams}g)`, unitLabel: `${grams}g`, price, qty: 1, grams }]);
    setWeightProduct(null);
    setCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((c) => c.flatMap((i) => {
      if (i.key !== key) return [i];
      const q = i.qty + delta;
      return q <= 0 ? [] : [{ ...i, qty: q }];
    }));
  };
  const removeItem = (key: string) => setCart((c) => c.filter((i) => i.key !== key));

  const weightPrice = weightProduct ? (grams / 1000) * weightProduct.priceValue : 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <button
        onClick={() => setCartOpen(true)}
        aria-label="Abrir carrinho"
        className="fixed right-5 top-5 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-fruit transition hover:opacity-95"
      >
        <ShoppingCart className="h-4 w-4" />
        <span>{formatBRL(cartTotal)}</span>
        {cartCount > 0 && (
          <span className="grid h-6 w-6 place-items-center rounded-full bg-background text-xs text-primary">{cartCount}</span>
        )}
      </button>

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-sunset opacity-[0.08]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-12 md:grid-cols-2 md:items-center md:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Direto do cerrado goiano
            </span>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">
              O sabor da <span className="text-gradient-sunset">fruta de verdade</span> em cada mordida.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Picolés, sorvetes e açaí feitos com até 90% de frutas frescas, leite natural da fazenda e receitas únicas que carregam o sol de Goiás.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#produtos" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-fruit transition hover:-translate-y-px hover:opacity-95">
                Ver cardápio e preços
              </a>
              <a href="#lojas" className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary">
                Onde encontrar
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Frutas</dt>
                <dd className="font-display text-3xl">90%</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Sabores</dt>
                <dd className="font-display text-3xl">40+</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Lojas</dt>
                <dd className="font-display text-3xl">12</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-sunset opacity-30 blur-3xl" />
            <img src={heroImg} alt="Picolés artesanais de manga, maracujá, morango, açaí e coco" width={1280} height={960} className="rounded-[2.5rem] shadow-fruit" />
          </div>
        </div>
      </section>

      <section id="diferenciais" className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nossos diferenciais</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Frescor, cremosidade e a alma do cerrado.</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              Trabalhamos com pequenos produtores goianos para garantir polpas no ponto certo e leite que chega da fazenda ao freezer em menos de 24h.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "90% de fruta", "Polpa fresca colhida no cerrado goiano, sem essências artificiais."],
              ["02", "Leite da fazenda", "Integral, natural e enriquecido — direto do produtor pra fábrica."],
              ["03", "Receitas únicas", "Cremosidade e refrescância em equilíbrio, do clássico ao gourmet."],
              ["04", "Feito no Brasil", "Produção artesanal com escala — qualidade que cabe na geladeira da família."],
            ].map(([num, title, desc]) => (
              <div key={num} className="group rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-fruit">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-sunset font-display text-lg font-semibold text-primary-foreground">{num}</div>
                <h3 className="mt-5 font-display text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="mx-auto max-w-6xl px-5 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Cardápio</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Escolha, adicione ao carrinho e aproveite.</h2>
          <p className="mt-4 text-muted-foreground">Picolés tradicionais, zero açúcar e premium, além de sorvetes e açaí no self-service por quilo.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.title} className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition hover:shadow-fruit">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground" style={{ background: p.tagColor }}>
                  {p.tag}
                </span>
                <h3 className="mt-4 font-display text-2xl md:text-3xl">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <div>
                    <div className="font-display text-3xl">{p.price}</div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">por {p.unit}</div>
                  </div>
                  <button
                    onClick={() => (p.byWeight ? openWeight(p) : addPicole(p))}
                    className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-fruit transition hover:opacity-90"
                  >
                    {p.byWeight ? "Comprar" : "+ Adicionar"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 -z-0 bg-gradient-sunset opacity-30" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Nossa história</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Nasceu em Goiás, conquistou o Brasil.</h2>
            <p className="mt-5 text-base leading-relaxed text-background/80">
              A Fruto de Goiás começou pequena, numa cozinha de família que acreditava que sorvete bom é o que respeita a fruta. Hoje somos referência com lojas próprias, distribuição para mercados e parcerias com revendedores.
            </p>
            <p className="mt-4 text-base leading-relaxed text-background/80">
              Continuamos com a mesma receita: fruta de verdade, leite fresco e nenhum atalho.
            </p>
          </div>
          <ul className="grid gap-4">
            {[
              ["2008", "Primeira sorveteria em Mauá, com 12 sabores."],
              ["2015", "Linha gourmet com pistache e chocolate belga."],
              ["2020", "Chegada do açaí premium e dos sorvetes por quilo."],
              ["2024", "12 lojas e distribuição em vários estados."],
            ].map(([year, text]) => (
              <li key={year} className="flex items-baseline gap-6 rounded-2xl border border-background/15 bg-background/5 p-5 backdrop-blur-sm">
                <span className="font-display text-3xl text-accent">{year}</span>
                <span className="text-sm text-background/85">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="lojas" className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Onde encontrar</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Nossas lojas.</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Visite uma das nossas unidades ou peça pelo iFood. Em breve em mais cidades do Brasil.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stores.map((s) => (
            <div
              key={s.name}
              className={
                s.featured
                  ? "relative rounded-3xl border-2 border-primary bg-gradient-sunset p-6 text-primary-foreground shadow-fruit lg:col-span-3"
                  : "rounded-3xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-soft"
              }
            >
              {s.featured && (
                <span className="inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {s.note}
                </span>
              )}
              <h3 className={s.featured ? "mt-3 font-display text-3xl md:text-4xl" : "font-display text-xl"}>
                {s.name}
              </h3>
              <p className={s.featured ? "mt-3 max-w-2xl text-base text-primary-foreground/95" : "mt-2 text-sm text-muted-foreground"}>
                {s.address}
              </p>
              <div className={`mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm ${s.featured ? "text-primary-foreground/95" : ""}`}>
                <span className="font-medium">{s.phone}</span>
                <span className={s.featured ? "" : "text-primary"}>{s.handle}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Fruto de Goiás — Picolés, sorvetes e açaí artesanais.
        </div>
      </footer>

      {weightProduct && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 md:items-center" onClick={() => setWeightProduct(null)}>
          <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-fruit" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Self-service</span>
                <h3 className="mt-1 font-display text-2xl">{weightProduct.title}</h3>
                <p className="text-sm text-muted-foreground">R$ 89,90 por kg</p>
              </div>
              <button onClick={() => setWeightProduct(null)} className="rounded-full p-2 hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-6">
              <label className="text-sm font-medium">Quantos ml/g você quer?</label>
              <div className="mt-3 flex items-center gap-3">
                <input
                  type="range"
                  min={100}
                  max={1000}
                  step={50}
                  value={grams}
                  onChange={(e) => setGrams(Number(e.target.value))}
                  className="flex-1 accent-[var(--primary)]"
                />
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={grams}
                  onChange={(e) => setGrams(Math.max(0, Number(e.target.value) || 0))}
                  className="w-24 rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                />
                <span className="text-sm text-muted-foreground">g</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {[200, 300, 500, 750, 1000].map((g) => (
                  <button key={g} onClick={() => setGrams(g)} className={`rounded-full border px-3 py-1 text-xs ${grams === g ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                    {g}g
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-secondary/50 p-4">
              <span className="text-sm text-muted-foreground">Total ({grams}g)</span>
              <span className="font-display text-3xl">{formatBRL(weightPrice)}</span>
            </div>
            <button onClick={confirmWeight} className="mt-4 w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-fruit hover:opacity-95">
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setCartOpen(false)}>
          <aside className="flex h-full w-full max-w-md flex-col bg-card shadow-fruit" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h3 className="font-display text-2xl">Seu carrinho</h3>
              <button onClick={() => setCartOpen(false)} className="rounded-full p-2 hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">Seu carrinho está vazio. Escolha um picolé ou monte seu pote.</p>
              ) : (
                <ul className="space-y-4">
                  {cart.map((i) => (
                    <li key={i.key} className="flex items-start justify-between gap-3 rounded-2xl border border-border p-4">
                      <div className="flex-1">
                        <p className="font-medium">{i.title}</p>
                        <p className="text-sm text-muted-foreground">{formatBRL(i.price)} · {i.unitLabel}</p>
                        {!i.grams && (
                          <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-border">
                            <button onClick={() => updateQty(i.key, -1)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                            <span className="min-w-6 text-center text-sm">{i.qty}</span>
                            <button onClick={() => updateQty(i.key, 1)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-display text-lg">{formatBRL(i.price * i.qty)}</div>
                        <button onClick={() => removeItem(i.key)} className="text-xs text-muted-foreground hover:text-primary">Remover</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border px-6 py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="font-display text-3xl">{formatBRL(cartTotal)}</span>
              </div>
              <button
                disabled={cart.length === 0}
                className="mt-4 w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-fruit transition hover:opacity-95 disabled:opacity-50"
              >
                Finalizar pedido
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
