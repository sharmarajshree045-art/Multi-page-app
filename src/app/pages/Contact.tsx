import { useState } from "react";
import { Check } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "General enquiry", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left */}
        <div>
          <p
            className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Get in touch
          </p>
          <h1
            className="text-5xl md:text-6xl font-medium leading-tight text-foreground"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            We read every message.
          </h1>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed max-w-md">
            Whether you have a question about an order, want to propose a collaboration, or simply
            want to talk craft — we respond within two business days.
          </p>

          <div className="mt-12 space-y-6">
            {[
              { label: "Email", value: "sharmarajshree045@gmail.com" },
              { label: "Phone", value: "+91 09876578" },
              { label: "Studio", value: "Gangashahar,bikaner, rajasthan pin 334401" },
              { label: "Hours", value: "Mon–Fri, 09:00–18:00 PT" },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-6 border-b border-border pb-5 last:border-0">
                <span
                  className="text-[10px] uppercase tracking-widest text-muted-foreground w-16 shrink-0 pt-0.5"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {label}
                </span>
                <span className="text-sm text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div>
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center mb-5">
                <Check size={20} className="text-accent" />
              </div>
              <h2
                className="text-2xl font-medium mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Message received
              </h2>
              <p className="text-sm text-muted-foreground max-w-xs">
                Thank you, {form.name.split(" ")[0]}. We will get back to you within two business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Field
                  label="Name"
                  type="text"
                  value={form.name}
                  required
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  required
                  onChange={(v) => setForm({ ...form, email: v })}
                />
              </div>

              <div>
                <label
                  className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-2"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Subject
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors appearance-none"
                >
                  {["General enquiry", "Order / shipping", "Maker collaboration", "Press", "Other"].map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-2"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Message
                </label>
                <textarea
                  rows={6}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Write your message here…"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 text-sm font-medium tracking-wide hover:bg-accent transition-colors"
              >
                Send message
              </button>

              <p className="text-xs text-muted-foreground text-center" style={{ fontFamily: "'DM Mono', monospace" }}>
                We do not share your details with third parties.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Map placeholder */}
      <div className="w-full h-64 bg-muted border-t border-border relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&h=300&fit=crop&auto=format"
          alt="San Francisco cityscape near the studio"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-background/90 px-6 py-3 text-center">
            <p className="text-sm font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
              Gangashahar
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Bikaner,Rajasthan, pin 334401</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  type,
  value,
  required,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  required?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-2"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
