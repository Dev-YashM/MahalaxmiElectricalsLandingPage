import { motion } from 'framer-motion';

const points = [
  'Wide range of brands and capacities',
  'Competitive prices for every budget',
  'Warranty and after-sales support',
  'Quick delivery available',
];

export default function CoolerSales() {
  return (
    <section id="sales" className="section-padding bg-palette-cream">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            Cooler <span className="text-palette-dusty">Sales</span>
          </h2>
          <p className="mt-4 text-palette-navy/80 text-lg">
            Buy air coolers at very affordable prices. Own your cooler and stay cool summer after summer.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-palette-dusty/10 p-8 flex items-center justify-center min-h-[280px] order-2 lg:order-1"
          >
            <div className="text-center">
              <p className="text-4xl font-display font-bold text-palette-navy">Best</p>
              <p className="text-xl text-palette-navy/80 mt-1">Prices</p>
              <p className="text-palette-navy/70 mt-4">Quality coolers at prices that won’t burn your pocket.</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-palette-cream p-8 shadow-card border border-palette-dusty/20 order-1 lg:order-2"
          >
            <ul className="space-y-4">
              {points.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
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
            <a href="#contact" className="mt-8 btn-secondary inline-block">
              Buy a Cooler
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
