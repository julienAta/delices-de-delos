import { useEffect, useState } from 'react';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[2s]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop')`,
          transform: loaded ? 'scale(1)' : 'scale(1.1)',
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-navy-deep/30" />

      {/* Decorative Frame */}
      <div className="absolute inset-8 md:inset-16 border border-gold/20 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Subtitle above */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-gold text-xs md:text-sm tracking-[0.4em] uppercase font-body font-light">
            Restaurant Gastronomique Méditerranéen
          </span>
        </div>

        {/* Ornament */}
        <div
          className={`flex items-center justify-center gap-3 my-6 transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="w-12 md:w-20 h-[0.5px] bg-gold/50" />
          <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold">
            <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" opacity="0.7" />
          </svg>
          <span className="w-12 md:w-20 h-[0.5px] bg-gold/50" />
        </div>

        {/* Title */}
        <h1
          className={`font-display text-6xl md:text-8xl lg:text-9xl font-bold text-cream leading-none tracking-tight transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Délices
          <span className="block text-gold italic font-medium text-5xl md:text-7xl lg:text-8xl mt-1">
            de Pierre
          </span>
        </h1>

        {/* Tagline */}
        <p
          className={`font-elegant text-xl md:text-2xl text-cream/85 mt-8 italic tracking-wide transition-all duration-1000 delay-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Où la mer Égée rencontre l'art culinaire
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 transition-all duration-1000 delay-[1200ms] ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="#reservation"
            className="px-10 py-4 bg-gold text-navy-deep text-xs tracking-[0.25em] uppercase font-body font-semibold hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-gold/30"
          >
            Réserver une table
          </a>
          <a
            href="#menu"
            className="px-10 py-4 border border-cream/50 text-cream text-xs tracking-[0.25em] uppercase font-body hover:border-gold hover:text-gold transition-all duration-300"
          >
            Découvrir la carte
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-cream/70 text-[10px] tracking-[0.3em] uppercase font-body">Découvrir</span>
        <svg width="16" height="24" viewBox="0 0 16 24" className="text-gold/50">
          <path d="M8 0 V20 M2 14 L8 20 L14 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
