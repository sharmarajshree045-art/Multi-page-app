import { useState } from "react";
import { Link } from "react-router";
import { products } from "../data/products";

const categories = ["All", "Ceramics", "Textiles", "Wood", "Lighting", "Paper"];

export default function Products() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p
          className="text-xs uppercase tracking-widest text-muted-foreground mb-3"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </p>
        <h1
          className="text-5xl md:text-6xl font-medium text-foreground"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          All goods
        </h1>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 text-xs uppercase tracking-widest transition-colors border ${
              active === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "text-muted-foreground border-border hover:border-foreground hover:text-foreground"
            }`}
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {filtered.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="group block"
          >
            <div className="aspect-[4/5] bg-muted overflow-hidden mb-4 relative">
              <img
                src={`https://images.unsplash.com/${product.imageId}?w=600&h=750&fit=crop&auto=format`}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.featured && (
                <span
                  className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] uppercase tracking-widest px-2 py-1"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Featured
                </span>
              )}
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p
                  className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {product.category}
                </p>
                <h2
                  className="text-base font-medium text-foreground group-hover:text-accent transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {product.name}
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">{product.tagline}</p>
              </div>
              <span className="text-sm font-medium text-foreground shrink-0 mt-5">
                ${product.price}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24 text-muted-foreground">
          <p className="text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
            Nothing in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
