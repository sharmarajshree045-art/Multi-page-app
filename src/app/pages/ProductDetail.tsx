import { Link, useParams } from "react-router";
import { ArrowLeft, Check } from "lucide-react";
import { getProduct, products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProduct(id) : undefined;

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-32 text-center">
        <h1
          className="text-4xl font-medium mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Product not found
        </h1>
        <p className="text-muted-foreground mb-8">
          This item may have sold out or been removed.
        </p>
        <Link to="/products" className="underline underline-offset-4 text-sm hover:text-accent transition-colors">
          Browse all goods
        </Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} />
          All goods
        </Link>
      </div>

      {/* Product detail */}
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image */}
        <div className="aspect-[4/5] bg-muted overflow-hidden">
          <img
            src={`https://images.unsplash.com/${product.imageId}?w=900&h=1125&fit=crop&auto=format`}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p
            className="text-xs uppercase tracking-widest text-accent mb-3"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {product.category}
          </p>
          <h1
            className="text-4xl md:text-5xl font-medium leading-tight text-foreground"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {product.name}
          </h1>
          <p className="text-base text-muted-foreground mt-2">{product.tagline}</p>

          <div className="flex items-center gap-4 mt-6">
            <span
              className="text-3xl font-medium text-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ${product.price}
            </span>
            <span
              className="text-xs uppercase tracking-widest text-muted-foreground border border-border px-2 py-1"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              In stock
            </span>
          </div>

          <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          {/* Details */}
          <ul className="mt-8 space-y-2 border-t border-border pt-6">
            {product.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Check size={13} className="text-accent mt-0.5 shrink-0" />
                {detail}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-10 flex gap-3">
            <button className="flex-1 bg-primary text-primary-foreground py-4 text-sm font-medium tracking-wide hover:bg-accent transition-colors">
              Add to cart
            </button>
            <button className="px-5 border border-border text-sm text-muted-foreground hover:border-foreground hover:text-foreground transition-colors">
              ♡
            </button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
            Free shipping on orders over $150 · Returns within 30 days
          </p>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-secondary border-t border-border py-16">
          <div className="max-w-6xl mx-auto px-6">
            <p
              className="text-xs uppercase tracking-widest text-muted-foreground mb-8"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              More in {product.category}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link key={rel.id} to={`/products/${rel.id}`} className="group block">
                  <div className="aspect-[4/5] bg-muted overflow-hidden mb-3">
                    <img
                      src={`https://images.unsplash.com/${rel.imageId}?w=600&h=750&fit=crop&auto=format`}
                      alt={rel.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3
                    className="text-base font-medium group-hover:text-accent transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {rel.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">${rel.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
