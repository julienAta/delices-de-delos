import { useState, useEffect, useRef } from 'react';

const menuData = {
  'Entrées': [
    { name: 'Carpaccio de Poulpe', desc: 'Poulpe grillé, câpres de Santorin, citron confit, huile d\'olive vierge', price: '18' },
    { name: 'Tartar de Daurade Royale', desc: 'Agrumes, fenouil croquant, caviar de hareng, émulsion d\'aneth', price: '22' },
    { name: 'Saganaki Truffé', desc: 'Fromage Graviera doré, miel de thym, truffe noire du Périgord', price: '16' },
    { name: 'Dolmas Revisités', desc: 'Feuilles de vigne farcies, riz sauvage, pignons, coulis de grenade', price: '14' },
    { name: 'Velouté de Fava', desc: 'Pois cassés de Santorin, huile d\'olive fumée, oignons caramélisés', price: '13' },
  ],
  'Plats': [
    { name: 'Agneau de Lait Rôti', desc: 'Épaule confite 12h, jus au romarin, purée de patate douce, légumes racines', price: '38' },
    { name: 'Loup de Mer en Croûte de Sel', desc: 'Loup entier, sel de Messolonghi, herbes sauvages, beurre citronné', price: '42' },
    { name: 'Moussaka Déconstructée', desc: 'Aubergine fumée, béchamel à la truffe, agneau effiloché, parmesan affiné', price: '32' },
    { name: 'Risotto à l\'Encre de Seiche', desc: 'Calamars grillés, bisque de crustacés, zeste d\'orange, piment d\'Espelette', price: '34' },
    { name: 'Filet de Bœuf Wagyu', desc: 'Maturé 45 jours, sauce au vin de Naoussa, champignons sauvages', price: '56' },
  ],
  'Desserts': [
    { name: 'Baklava Glacé', desc: 'Feuilleté pistache-miel, glace fleur d\'oranger, sirop d\'érable grec', price: '15' },
    { name: 'Galaktoboureko Revisité', desc: 'Crème de semoule vanillée, pâte phyllo croustillante, sorbet mandarine', price: '14' },
    { name: 'Sphère Chocolat & Olive', desc: 'Mousse chocolat noir 70%, cœur huile d\'olive, éclats de fleur de sel', price: '16' },
    { name: 'Pavlova aux Figues', desc: 'Meringue craquante, crème mascarpone, figues rôties au miel, noix', price: '15' },
  ],
};

const categories = Object.keys(menuData);

const Menu = () => {
  const [active, setActive] = useState(categories[0]);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="relative py-28 md:py-36 bg-navy-deep overflow-hidden" ref={ref}>
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #C5A55A 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-light">Gastronomie</span>
          <div className="divider-ornament my-4">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gold">
              <path d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-cream font-bold">
            Notre <span className="text-gold italic">Carte</span>
          </h2>
          <p className="font-elegant text-lg text-cream/75 mt-4 italic">
            Une ode à la Méditerranée, de l'entrée au dessert
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex justify-center gap-2 md:gap-6 mb-14 transition-all duration-1000 delay-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-3 text-xs md:text-sm tracking-[0.2em] uppercase font-body transition-all duration-300 border ${
                active === cat
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-cream/20 text-cream/65 hover:border-cream/50 hover:text-cream/90'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-0">
          {menuData[active].map((item, i) => (
            <div
              key={`${active}-${i}`}
              className={`group py-7 border-b border-cream/15 hover:bg-cream/[0.02] px-4 transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              {/* Top row: Name + dots + Price */}
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-xl md:text-2xl text-cream font-medium group-hover:text-gold transition-colors duration-300 whitespace-nowrap">
                  {item.name}
                </h3>
                <div className="flex-1 border-b border-dotted border-cream/15 mb-1 hidden md:block" />
                <span className="font-display text-2xl text-gold font-semibold whitespace-nowrap">
                  {item.price}€
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-cream/70 font-body mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-cream/60 text-xs tracking-wider font-body mt-12 italic">
          Tous nos plats peuvent être adaptés selon vos allergies et préférences alimentaires
        </p>
      </div>
    </section>
  );
};

export default Menu;
