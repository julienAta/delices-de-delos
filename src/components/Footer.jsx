const Footer = () => {
  return (
    <footer className="bg-navy-deep border-t border-cream/15">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <span className="font-display text-3xl font-bold text-cream">Délices</span>
              <span className="block text-gold text-[10px] tracking-[0.35em] uppercase font-body font-light">
                de Pierre
              </span>
            </div>
            <p className="text-cream/70 text-sm font-body leading-relaxed">
              Restaurant gastronomique méditerranéen au cœur de Paris. 
              Une invitation au voyage culinaire depuis 2011.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {['Instagram', 'Facebook', 'TripAdvisor'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 border border-cream/30 flex items-center justify-center text-cream/70 hover:border-gold hover:text-gold transition-all duration-300 text-xs font-body"
                  title={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-body font-medium mb-6">Navigation</h4>
            <div className="space-y-3">
              {[
                { label: 'Notre Histoire', href: '#about' },
                { label: 'La Carte', href: '#menu' },
                { label: 'Galerie', href: '#gallery' },
                { label: 'Avis', href: '#testimonials' },
                { label: 'Réservation', href: '#reservation' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-cream/70 hover:text-gold text-sm font-body transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Horaires */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-body font-medium mb-6">Horaires</h4>
            <div className="space-y-3 text-sm font-body">
              <div className="flex justify-between text-cream/70">
                <span>Mardi — Vendredi</span>
                <span className="text-cream/80">12h — 14h30</span>
              </div>
              <div className="flex justify-between text-cream/70">
                <span></span>
                <span className="text-cream/80">19h — 23h</span>
              </div>
              <div className="w-full h-[0.5px] bg-cream/10 my-2" />
              <div className="flex justify-between text-cream/70">
                <span>Samedi — Dimanche</span>
                <span className="text-cream/80">12h — 15h</span>
              </div>
              <div className="flex justify-between text-cream/70">
                <span></span>
                <span className="text-cream/80">19h — 23h30</span>
              </div>
              <div className="w-full h-[0.5px] bg-cream/10 my-2" />
              <div className="flex justify-between">
                <span className="text-cream/60">Lundi</span>
                <span className="text-terracotta/60 text-xs tracking-wider uppercase">Fermé</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-body font-medium mb-6">Contact</h4>
            <div className="space-y-4 text-sm font-body text-cream/70">
              <p>
                42 Rue de la Paix<br />
                75002 Paris, France
              </p>
              <p>
                <a href="tel:+33142867700" className="hover:text-gold transition-colors duration-300">
                  +33 1 42 86 77 00
                </a>
              </p>
              <p>
                <a href="mailto:contact@delicesdepierre.fr" className="hover:text-gold transition-colors duration-300">
                  contact@delicesdepierre.fr
                </a>
              </p>
            </div>

            {/* Michelin Badge */}
            <div className="mt-6 flex items-center gap-2 text-cream/50">
              <span className="text-lg">⭐</span>
              <span className="text-xs tracking-wider font-body uppercase">Guide Michelin 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/15">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-xs font-body">
            © 2025 Délices de Pierre — Tous droits réservés
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-cream/50 hover:text-cream/70 text-xs font-body transition-colors duration-300">
              Mentions légales
            </a>
            <a href="#" className="text-cream/50 hover:text-cream/70 text-xs font-body transition-colors duration-300">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
