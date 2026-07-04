import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { products } from "../data/products";

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="flex flex-col justify-center px-8 md:px-16 py-24 lg:py-32">
            <span
              className="text-xs uppercase tracking-widest text-accent mb-6"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Small-batch craftsmanship
            </span>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight text-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Objects made
              <br />
              <em className="not-italic text-accent">to last.</em>
            </h1>
            <p className="mt-6 text-base text-muted-foreground max-w-md leading-relaxed">
              We work with independent makers across four continents to bring you goods that reward
              daily use — ceramics, textiles, wood, light.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-accent transition-colors"
              >
                Shop all goods
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/about"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Our story
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block bg-muted">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&h=700&fit=crop&auto=format"
              alt="Artisan ceramic vessels on a natural linen surface"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/10" />
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="border-y border-border bg-secondary overflow-hidden py-3">
        <p
          className="whitespace-nowrap text-xs uppercase tracking-widest text-muted-foreground animate-marquee"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {"Ceramics · Textiles · Wood · Lighting · Paper · Ceramics · Textiles · Wood · Lighting · Paper · Ceramics · Textiles · Wood · Lighting · Paper ·"}
        </p>
      </div>

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p
              className="text-xs uppercase tracking-widest text-muted-foreground mb-2"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Curated selection
            </p>
            <h2
              className="text-3xl md:text-4xl font-medium text-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured goods
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden md:inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="group block"
            >
              <div className="aspect-[4/5] bg-muted overflow-hidden mb-4">
                <img
                  src={`https://images.unsplash.com/${product.imageId}?w=600&h=750&fit=crop&auto=format`}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>
                    {product.category}
                  </p>
                  <h3 className="text-base font-medium text-foreground group-hover:text-accent transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{product.tagline}</p>
                </div>
                <span className="text-sm font-medium text-foreground shrink-0 mt-5">
                  ${product.price}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4">
            View all goods →
          </Link>
        </div>
      </section>

      {/* Ethos strip */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { label: "Small batches", body: "Never mass-produced. Each run is limited so makers can maintain quality at every step." },
            { label: "Honest materials", body: "Nothing hidden. Every product page lists exactly what it's made from and how to care for it." },
            { label: "Maker-first pricing", body: "Makers set their price. We add a transparent margin. No race to the bottom." },
          ].map(({ label, body }) => (
            <div key={label}>
              <h3 className="text-lg font-medium mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {label}
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/70">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
