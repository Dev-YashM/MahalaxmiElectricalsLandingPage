import { motion } from 'framer-motion';

const services = [
  { title: 'Electrical Repairs', desc: 'Fault finding, wiring, and repairs for home and shop.' },
  { title: 'Household Components', desc: 'Switches, sockets, wires, and other electrical components.' },
];

export default function ElectricalServices() {
  return (
    <section id="services" className="section-padding bg-palette-cream">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            Electrical <span className="text-palette-dusty">Services</span>
          </h2>
          <p className="mt-4 text-palette-navy/80">
            We also offer electrical repair services and household electrical component sales.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {services.map((item, i) => (
            <div
              key={item.title}
              className="p-6 rounded-xl bg-palette-beige-light border border-palette-dusty/20 hover:border-palette-dusty/40 transition-colors"
            >
              <h3 className="font-display font-bold text-lg text-palette-dusty">{item.title}</h3>
              <p className="mt-2 text-palette-navy/80 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
        <p className="text-center mt-6 text-palette-navy/60 text-sm">
          For electrical work, call us or reach out via WhatsApp.
        </p>
      </div>
    </section>
  );
}
