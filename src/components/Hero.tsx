import { Button } from "./Button";

export function Hero() {
  return (
    <section
      className="relative min-h-[92vh] overflow-hidden bg-ink text-porcelain"
      id="top"
    >
<section className="relative min-h-screen overflow-hidden bg-black">
  
  {/* BACKGROUND VIDEO */}
  <div className="absolute inset-0 flex justify-end">
    <div className="w-full lg:w-1/2 h-full bg-black flex items-center justify-end">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-auto max-w-none object-contain opacity-90 translate-y-[100px]"
      >
        <source src={"../Media/hero.mp4"} type="video/mp4" />
      </video>
    </div>
  </div>

  {/* DARK GRADIENT BLEND */}
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />

  {/* CONTENT */}
  <div className="relative z-10 flex min-h-screen items-center">
    <div className="section-shell w-full">
      <div className="max-w-2xl">
        
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-stone-300">
          Since 1987 • Gold & Silver Craftsmanship
        </p>

        <h1 className="font-display text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
          Rajat Jewellers
        </h1>

        <p className="mt-8 text-lg leading-relaxed text-stone-300 sm:text-xl">
          Modern and traditional Indian jewelry crafted in gold and silver — designed for everyday elegance, office wear, celebrations, and weddings since 1987.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button className="bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-black">
            Shop Collection
          </button>

          <button className="border border-stone-500 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            Bridal Jewelry
          </button>
        </div>

      </div>
    </div>
  </div>
</section>
      
    </section>
  );
}
