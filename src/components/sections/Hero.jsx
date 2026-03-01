import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-palette-cream via-palette-beige-light to-palette-dusty/10">
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-palette-dusty/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-palette-navy/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-palette-beige/20 rounded-full blur-3xl" />
      </div>

      <div className="container-narrow section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-palette-dusty font-semibold uppercase tracking-wider text-sm mb-4"
            >
              Beat the Heat This Summer
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-palette-navy leading-tight"
            >
              Rent & Buy{' '}
              <span className="text-palette-dusty">Air Coolers</span>
              <br />
              at <span className="text-palette-navy">Affordable</span> Prices
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-lg text-palette-navy/80 max-w-xl"
            >
              MAHALAXMI ELECTRICALS – Your one-stop for cooler rentals and sales. Stay cool all summer without burning a hole in your pocket.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a href="#rentals" className="btn-primary">
                Rent a Cooler
              </a>
              <a href="#sales" className="btn-secondary">
                Buy a Cooler
              </a>
              <a href="#app" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-palette-navy text-palette-cream hover:bg-palette-navy-dark transition-all">
                Download Our App
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-palette-dusty/20 to-palette-beige/30 flex items-center justify-center shadow-premium overflow-hidden border border-palette-cream">
              <img
                src="/images/coolers.png"
                alt="Commercial air coolers available for rent and sale"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
