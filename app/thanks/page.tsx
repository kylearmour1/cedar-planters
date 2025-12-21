export default function Thanks() {
  return (
    
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold">Message received</h1>
        <p className="mt-4 text-white/70">
          Thanks for reaching out. I’ll get back to you soon with pricing and lead time.
        </p>

        <a
          href="/"
          className="inline-block mt-8 rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:opacity-90"
        >
          Back to home
        </a>
      </div>
    </main>
  );
}
