import { useState, useEffect, useRef } from 'react';

const Reservation = () => {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const timeSlots = ['12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  return (
    <section id="reservation" className="relative py-28 md:py-36 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-navy-deep/90" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left - Info */}
          <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-light">Réservation</span>
            <div className="divider-ornament justify-start my-4">
              <svg width="14" height="14" viewBox="0 0 14 14" className="text-gold">
                <path d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-cream font-bold mb-6">
              Votre Table <br />
              <span className="text-gold italic">Vous Attend</span>
            </h2>
            <p className="font-elegant text-lg text-cream/75 italic leading-relaxed mb-12">
              Réservez votre expérience gastronomique et laissez-nous préparer un moment inoubliable pour vous.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold text-sm">📍</span>
                </div>
                <div>
                  <p className="text-cream font-body text-sm font-medium">Adresse</p>
                  <p className="text-cream/75 font-body text-sm">42 Rue de la Paix, 75002 Paris</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold text-sm">📞</span>
                </div>
                <div>
                  <p className="text-cream font-body text-sm font-medium">Téléphone</p>
                  <p className="text-cream/75 font-body text-sm">+33 1 42 86 77 00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold text-sm">🕐</span>
                </div>
                <div>
                  <p className="text-cream font-body text-sm font-medium">Horaires</p>
                  <p className="text-cream/75 font-body text-sm">
                    Déjeuner : 12h00 — 14h30<br />
                    Dîner : 19h00 — 23h00<br />
                    <span className="text-gold/60">Fermé le lundi</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className={`transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {submitted ? (
              <div className="bg-cream/10 border border-gold/30 p-12 text-center backdrop-blur-sm">
                <div className="text-5xl mb-4">✨</div>
                <h3 className="font-display text-2xl text-cream font-semibold mb-3">Merci !</h3>
                <p className="text-cream/80 font-body text-sm">
                  Votre réservation a bien été enregistrée. Nous vous confirmerons par email sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-cream/10 border border-cream/20 p-8 md:p-10 backdrop-blur-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="md:col-span-2">
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Nom complet *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300 placeholder-cream/40"
                      placeholder="Votre nom"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300 placeholder-cream/40"
                      placeholder="votre@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300 placeholder-cream/40"
                      placeholder="+33 6 00 00 00 00"
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Heure *</label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300"
                    >
                      <option value="" className="bg-navy-deep">Choisir</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t} className="bg-navy-deep">{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Convives *</label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300"
                    >
                      {[1,2,3,4,5,6,7,8].map((n) => (
                        <option key={n} value={n} className="bg-navy-deep">{n} {n === 1 ? 'personne' : 'personnes'}</option>
                      ))}
                      <option value="9+" className="bg-navy-deep">9+ (nous contacter)</option>
                    </select>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Occasion</label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300"
                    >
                      <option value="" className="bg-navy-deep">Aucune en particulier</option>
                      <option value="birthday" className="bg-navy-deep">Anniversaire</option>
                      <option value="romantic" className="bg-navy-deep">Dîner romantique</option>
                      <option value="business" className="bg-navy-deep">Repas d'affaires</option>
                      <option value="celebration" className="bg-navy-deep">Célébration</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2">
                    <label className="text-cream/70 text-xs tracking-wider uppercase font-body block mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-transparent border-b border-cream/30 text-cream font-body py-3 focus:border-gold outline-none transition-colors duration-300 placeholder-cream/40 resize-none"
                      placeholder="Allergies, préférences, demandes spéciales..."
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full mt-8 py-4 bg-gold text-navy-deep text-xs tracking-[0.25em] uppercase font-body font-semibold hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-gold/20"
                >
                  Confirmer la réservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
