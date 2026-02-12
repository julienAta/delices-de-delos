import { useEffect, useRef, useState } from 'react';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop',
    alt: 'Plat gastronomique',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop',
    alt: 'Intérieur du restaurant',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=600&auto=format&fit=crop',
    alt: 'Cocktail signature',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop',
    alt: 'Salade méditerranéenne',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop',
    alt: 'Dessert raffiné',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    alt: 'Ambiance du restaurant',
    span: 'md:col-span-2',
  },
];

const Gallery = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="relative py-28 md:py-36 bg-cream overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-light">Ambiance</span>
          <div className="divider-ornament my-4">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gold">
              <path d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-navy-deep font-bold">
            Notre <span className="text-gold italic">Univers</span>
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group cursor-pointer ${img.span} transition-all duration-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 md:h-full min-h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/40 transition-all duration-500 flex items-end">
                <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-cream text-sm font-body tracking-wider">{img.alt}</p>
                </div>
              </div>
              {/* Gold corner accent on hover */}
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[3px] border-l-[3px] border-gold opacity-0 group-hover:w-10 group-hover:h-10 group-hover:opacity-100 transition-all duration-500 m-3" />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[3px] border-r-[3px] border-gold opacity-0 group-hover:w-10 group-hover:h-10 group-hover:opacity-100 transition-all duration-500 m-3" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
