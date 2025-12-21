
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            Cedar Planter Boxes
          </h1>
          <p className="mt-5 text-lg text-white/70 leading-relaxed">
            Handmade cedar planter boxes built for outdoors. Custom sizes available.
          </p>
        </header>

        {/* Photos */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img
              src="/images/planter-1.jpg"
              alt="Cedar planter box"
              className="h-64 w-full object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img
              src="/images/planter-2.jpg"
              alt="Cedar planter box"
              className="h-64 w-full object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img
              src="/images/planter-3.jpg"
              alt="Cedar planter box"
              className="h-64 w-full object-cover"
            />
          </div>
        </div>

        {/* Card */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
          <h2 className="text-3xl font-semibold">Reach Out</h2>
          <p className="mt-3 text-white/70 leading-relaxed">
            Interested in a cedar planter? Fill out the form below and I’ll get back to you
            with pricing and lead time.
          </p>

          {/* Quick details */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-white/60">Available sizes</p>
              <p className="mt-1 font-semibold">
                36” (2) • 13” (2) • 10” (4) • 6” (4)
              </p>
              <p className="mt-2 text-sm text-white/70">
                These are my standard builds. Requests outside these sizes are welcome.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-white/60">Design options</p>
              <p className="mt-1 font-semibold">Natural • Color • Stencil</p>
              <p className="mt-2 text-sm text-white/70">
                Custom colors or stencil designs available at an additional cost.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-white/60">Lead time</p>
              <p className="mt-1 font-semibold">Typically 3–7 days</p>
              <p className="mt-2 text-sm text-white/70">
                Depends on demand and order size.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-white/60">Pickup / Delivery</p>
              <p className="mt-1 font-semibold">Pickup in Hayden</p>
              <p className="mt-2 text-sm text-white/70">
                Delivery available — fee depends on distance.
              </p>
            </div>
          </div>

          <form
            action="https://formspree.io/f/xkowoazq"
            method="POST"
            className="mt-8 space-y-5"
          >
            {/* Redirect after submit (works locally + when deployed) */}
            <input type="hidden" name="_redirect" value="/thanks" />

            {/* 3-up row on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Email Address"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />
            </div>

            <textarea
              name="message"
              required
              rows={7}
              placeholder="Which size(s) do you want (36 / 13 / 10 / 6)? Quantity? Natural or color/stencil? Pickup in Hayden or delivery (and your approximate area)?"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10 resize-y"
            />

            {/* Honeypot spam protection */}
            <input
              type="text"
              name="_gotcha"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-3 font-semibold text-black hover:opacity-90 active:opacity-80"
              >
                Send Message
              </button>

              <p className="text-sm text-white/60">
                Prefer email?{" "}
                <a
                  className="underline underline-offset-4 hover:text-white"
                  href="mailto:kylearmour1@outlook.com"
                >
                  kylearmour1@outlook.com
                </a>
              </p>
            </div>

            <p className="pt-1 text-xs text-white/45">
              Tip: Standard sizes help keep pricing consistent, but I’m happy to discuss special requests.
            </p>
          </form>
        </section>

        <footer className="mt-10 text-center text-xs text-white/45">
          Local pickup available in the Coeur d’Alene / Hayden area.
        </footer>
      </div>
    </main>
  );
}
