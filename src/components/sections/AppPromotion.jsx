import { motion } from 'framer-motion';

const appFeatures = [
  'Browse and book cooler rentals on the go',
  'Compare and buy coolers at best prices',
  'Track orders and manage rentals easily',
  'Exclusive app-only offers',
];

export default function AppPromotion() {
  return (
    <section id="app" className="section-padding bg-gradient-to-r from-palette-navy to-palette-navy-dark text-palette-cream">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl">
              Download Our <span className="text-palette-beige">App</span>
            </h2>
            <p className="mt-4 text-palette-beige-light text-lg">
              We’ve built a mobile app for cooler rentals and sales. Rent or buy with a few taps – faster and easier.
            </p>
            <ul className="mt-6 space-y-3">
              {appFeatures.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-palette-beige/30 flex items-center justify-center text-sm">✓</span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-palette-cream text-palette-navy hover:bg-palette-beige-light transition-colors"
              >
                Get APK
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-palette-beige text-palette-navy hover:bg-palette-beige-light transition-colors"
              >
                Get it on Google Play
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-56 h-72 rounded-3xl bg-palette-navy-dark/80 border-4 border-palette-beige/20 flex items-center justify-center shadow-2xl">
              <div className="text-center p-4">
                <div className="w-24 h-24 mx-auto rounded-2xl bg-palette-cream flex items-center justify-center p-2 overflow-hidden">
                  <img
                    src="/logos/lightLogo.png"
                    alt="App icon"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-4 font-display font-bold text-palette-cream">Mahalaxmi</p>
                <p className="text-palette-beige font-semibold">Electricals App</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
