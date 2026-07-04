export default function About() {
  const team = [
    {
      name: "Saoirse Brennan",
      role: "Founder & Curator",
      bio: "Former ceramicist turned shop owner. Spent seven years making functional ware before pivoting to champion other makers full-time.",
      img: "photo-1494790108377-be9c29b29330",
    },
    {
      name: "Takeshi Mori",
      role: "Materials Director",
      bio: "Trained in traditional Japanese joinery. Responsible for sourcing, vetting, and building relationships with every maker in our network.",
      img: "photo-1507003211169-0a1dd7228f2d",
    },
    {
      name: "Eleni Vassilakis",
      role: "Studio Manager",
      bio: "Keeps the operation honest — from dispatch timelines to maker payments. Nothing ships without Eleni's sign-off.",
      img: "photo-1438761681033-6461ffad8d80",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p
            className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Multipage App
          </p>
          <h1
            className="text-5xl md:text-6xl font-medium leading-tight text-foreground"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            We sell things
            <br />
            <em>worth keeping.</em>
          </h1>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed max-w-lg">
            Atelier Goods started as a monthly pop-up in a San Francisco foundry. We had a table,
            some ceramics from three friends, and a belief that people would pay fairly for things
            made well. Seven years later, that belief has held.
          </p>
        </div>
        <div className="aspect-[4/3] bg-muted overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format"
            alt="The Atelier Goods studio space with natural light"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <hr className="border-border" />
      </div>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p
          className="text-xs uppercase tracking-widest text-muted-foreground mb-10"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          What we stand for
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {[
            {
              num: "01",
              title: "The object before the brand",
              body: "We care less about maker fame than maker craft. Most of our partners have no Instagram presence. Their work speaks.",
            },
            {
              num: "02",
              title: "Transparency as default",
              body: "Every product listing shows the cost split. Maker share, our margin, shipping. No surprises at checkout or in principle.",
            },
            {
              num: "03",
              title: "Long relationships",
              body: "We do not rotate makers seasonally. We commit for years, which lets them plan, invest, and improve without anxiety.",
            },
            {
              num: "04",
              title: "Slow is the right speed",
              body: "New arrivals come four times a year. Deliberate pace keeps quality high and avoids the pressure that produces corners cut.",
            },
          ].map(({ num, title, body }) => (
            <div key={num} className="flex gap-6">
              <span
                className="text-xs text-muted-foreground mt-1 shrink-0 w-8"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {num}
              </span>
              <div>
                <h3
                  className="text-lg font-medium mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary border-y border-border py-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "47", label: "Makers" },
            { value: "18", label: "Countries" },
            { value: "6,200+", label: "Orders shipped" },
            { value: "100%", label: "Independent" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p
                className="text-4xl font-medium text-foreground"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p
          className="text-xs uppercase tracking-widest text-muted-foreground mb-10"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          The people behind it
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map(({ name, role, bio, img }) => (
            <div key={name}>
              <div className="aspect-[3/4] bg-muted overflow-hidden mb-4">
                <img
                  src={`https://images.unsplash.com/${img}?w=400&h=533&fit=crop&auto=format`}
                  alt={name}
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              <h3
                className="text-base font-medium"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {name}
              </h3>
              <p className="text-xs uppercase tracking-widest text-accent mt-0.5 mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>
                {role}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
