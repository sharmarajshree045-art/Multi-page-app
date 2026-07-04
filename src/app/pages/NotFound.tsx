import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p
        className="text-8xl font-medium text-border mb-6"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        404
      </p>
      <h1
        className="text-3xl font-medium text-foreground mb-3"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Page not found
      </h1>
      <p className="text-muted-foreground text-sm mb-8 max-w-sm">
        The page you were looking for has moved, or never existed.
      </p>
      <Link
        to="/"
        className="bg-primary text-primary-foreground px-7 py-3 text-sm font-medium hover:bg-accent transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
