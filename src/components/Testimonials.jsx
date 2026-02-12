import { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    name: 'Marie-Claire Dubois',
    role: 'Critique Gastronomique — Le Figaro',
    text: 'Une expérience transcendante. Le carpaccio de poulpe est sans doute le meilleur que j\'ai goûté en dehors de la Grèce. Chaque bouchée raconte une histoire millénaire, sublimée par un savoir-faire contemporain remarquable.',
    rating: 5,
  },
  {
    name: 'Giorgos Papadimitriou',
    role: 'Sommelier — Guide Hachette',
    text: 'La carte des vins est un véritable trésor. Découvrir un Assyrtiko de Santorin parfaitement accordé à un loup de mer en croûte de sel... c\'est le genre de moment qui vous marque à vie. Bravo au chef et à son équipe.',
    rating: 5,
  },
  {
    name: 'Sophie & Laurent Martin',
    role: 'Clients fidèles depuis 2015',
    text: 'Notre table d\'anniversaire depuis 8 ans. L\'atmosphère est magique, le service impeccable, et la moussaka déconstructée est devenue notre madeleine de Proust. Un lieu qui ne déçoit jamais.',
    rating: 5,
  },
  {
    name: 'Alessandro Ferretti',
    role: 'Chef Étoilé — Milan',
    text: 'Andréas a réussi l\'impossible : moderniser la cuisine grecque sans trahir son âme. Le risotto à l\'encre de seiche est un chef-d\'œuvre d\'équilibre. Je reviens à chaque passage à Paris.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-28 md:py-36 bg-white-warm overflow-hidden" ref={ref}>
      {/* Decorative quotes */}
      <div className="absolute top-16 left-10 text-[200px] font-display text-gold/[0.04] leading-none select-none">
        "
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-light">Témoignages</span>
          <div className="divider-ornament my-4">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gold">
              <path d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-navy-deep font-bold">
            Ce Qu'ils <span className="text-gold italic">Disent</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className={`relative transition-all duration-1000 delay-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="text-center max-w-3xl mx-auto">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" className="text-gold">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <div className="relative min-h-[160px]">
              {testimonials.map((t, i) => (
                <p
                  key={i}
                  className={`font-elegant text-xl md:text-2xl text-charcoal/90 italic leading-relaxed absolute inset-0 transition-all duration-700 ${
                    i === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  "{t.text}"
                </p>
              ))}
            </div>

            {/* Author */}
            <div className="mt-10">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${
                    i === current ? 'opacity-100' : 'opacity-0 absolute pointer-events-none'
                  }`}
                >
                  {i === current && (
                    <>
                      <p className="font-display text-lg text-navy-deep font-semibold">{t.name}</p>
                      <p className="text-xs tracking-[0.15em] uppercase text-gold font-body mt-1">{t.role}</p>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-3 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-gold w-8' : 'bg-navy/20 hover:bg-gold/50'
                  }`}
                  aria-label={`Témoignage ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
