import { motion } from 'framer-motion';

const benefits = [
  'Daily, weekly & monthly rental options',
  'Well-maintained, clean coolers',
  'Delivery and pickup at your doorstep',
  'No hidden charges – transparent pricing',
];

export default function CoolerRentals() {
  return (
    <section id="rentals" className="section-padding bg-gradient-to-br from-palette-beige/30 to-palette-dusty/10">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-palette-dusty font-semibold uppercase tracking-wider text-sm">Main highlight</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy mt-2">
            Cooler <span className="text-palette-dusty">Rentals</span>
          </h2>
          <p className="mt-4 text-palette-navy/80 text-lg">
            Rent air coolers at very affordable prices. Perfect for summer events, homes, and offices.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-palette-cream p-8 shadow-card border border-palette-dusty/20"
          >
            <ul className="space-y-4">
              {benefits.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-palette-dusty/20 flex items-center justify-center text-palette-dusty">✓</span>
                  <span className="text-palette-navy/90">{item}</span>
                </motion.li>
              ))}
            </ul>
            <a href="#contact" className="mt-8 btn-primary inline-block">
              Rent a Cooler
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-palette-beige/40 p-8 flex items-center justify-center min-h-[280px]"
          >
            <div className="text-center">
              <p className="text-4xl font-display font-bold text-palette-navy">Affordable</p>
              <p className="text-xl text-palette-navy/80 mt-1">Rental Plans</p>
              <p className="text-palette-navy/70 mt-4">Starting at great prices. Book via app or call us!</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
