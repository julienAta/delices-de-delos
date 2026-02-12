import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Notre Histoire', href: '#about' },
    { label: 'La Carte', href: '#menu' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Avis', href: '#testimonials' },
    { label: 'Réserver', href: '#reservation' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-deep/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center group">
          <span className="font-display text-2xl font-bold tracking-wide text-cream group-hover:text-gold transition-colors duration-300">
            Délices
          </span>
          <span className="text-gold text-[10px] tracking-[0.35em] uppercase font-body font-light -mt-1">
            de Pierre
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream/80 hover:text-gold text-sm tracking-wider uppercase font-body font-light transition-colors duration-300 hover-gold-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="#reservation"
          className="hidden md:inline-block px-6 py-2.5 border border-gold/60 text-gold text-xs tracking-[0.2em] uppercase font-body hover:bg-gold hover:text-navy-deep transition-all duration-300"
        >
          Réserver
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`w-6 h-[1.5px] bg-cream transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`w-6 h-[1.5px] bg-cream transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-[1.5px] bg-cream transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-navy-deep/98 backdrop-blur-lg transition-all duration-500 overflow-hidden ${
          mobileOpen ? 'max-h-96 border-t border-gold/20' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col items-center py-8 gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-cream/80 hover:text-gold text-sm tracking-widest uppercase font-body transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
