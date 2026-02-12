import { useEffect, useRef, useState } from 'react';

const About = () => {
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

  return (
    <section id="about" className="relative py-28 md:py-36 bg-white-warm overflow-hidden" ref={ref}>
      {/* Decorative Background Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03]">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          {[...Array(8)].map((_, i) => (
            <circle key={i} cx="200" cy="200" r={40 + i * 22} fill="none" stroke="#C5A55A" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-light">Notre Histoire</span>
          <div className="divider-ornament my-4">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gold">
              <path d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-navy-deep font-bold">
            L'Âme de <span className="text-gold italic">Pierre</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className={`relative transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop"
                alt="Chef préparant un plat"
                className="w-full h-[500px] object-cover"
              />
              {/* Decorative frame offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 -z-10" />
            </div>

            {/* Stats Badge */}
            <div className="absolute -bottom-8 -left-4 md:left-8 bg-navy-deep text-cream px-8 py-6 shadow-xl">
              <span className="font-display text-4xl font-bold text-gold">15</span>
              <span className="block text-xs tracking-[0.2em] uppercase font-body font-light mt-1">
                Années d'excellence
              </span>
            </div>
          </div>

          {/* Text Side */}
          <div className={`transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <p className="font-elegant text-2xl md:text-3xl text-navy italic leading-relaxed mb-8">
              "La cuisine est un voyage — chaque plat est une escale entre la Grèce antique et la modernité."
            </p>

            <div className="space-y-6 text-charcoal/90 font-body text-base leading-relaxed">
              <p>
                Fondé en 2011 par le chef <strong className="text-navy font-semibold">Andréas Nikolaïdis</strong>, 
                Délices de Pierre est né d'un rêve : faire voyager les palais jusqu'aux rivages de la mer Égée, 
                sans quitter la table.
              </p>
              <p>
                Notre cuisine puise dans les traditions millénaires de la Méditerranée orientale, 
                sublimée par des techniques contemporaines et des produits d'exception. 
                Chaque ingrédient est sélectionné avec la rigueur d'un orfèvre — huile d'olive de Kalamata, 
                safran de Kozani, herbes sauvages des Cyclades.
              </p>
              <p>
                Le prénom Pierre, du grec « petra » signifiant la roche, symbolise la solidité et l'authenticité. 
                C'est cette essence que nous cherchons à capturer dans chaque assiette.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 flex items-center gap-4">
              <div className="w-16 h-[1px] bg-gold" />
              <div>
                <p className="font-display text-lg text-navy italic">Andréas Nikolaïdis</p>
                <p className="text-xs tracking-[0.2em] uppercase text-gold font-body">Chef Fondateur</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Row */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 transition-all duration-1000 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            {
              icon: '🌿',
              title: 'Produits d\'Exception',
              desc: 'Ingrédients sourcés directement auprès de producteurs grecs et méditerranéens, pour une fraîcheur et une authenticité incomparables.',
            },
            {
              icon: '🔥',
              title: 'Cuisson au Feu de Bois',
              desc: 'Notre four à bois centenaire et notre grill au charbon apportent cette saveur fumée unique, signature de notre maison.',
            },
            {
              icon: '🍷',
              title: 'Cave d\'Exception',
              desc: 'Plus de 300 références, des grands crus français aux trésors viticoles grecs — Assyrtiko, Xinomavro, Agiorgitiko.',
            },
          ].map((item, i) => (
            <div key={i} className="text-center px-6 py-8 group hover:bg-cream/50 transition-all duration-500 rounded-sm">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
              <h3 className="font-display text-xl text-navy-deep font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-charcoal/80 font-body leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
