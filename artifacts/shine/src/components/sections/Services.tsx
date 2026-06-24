import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Curation & Direction",
    description: "We identify potential and guide it toward brilliance. Art direction that elevates the core concept."
  },
  {
    number: "02",
    title: "Brand Identity",
    description: "Visual systems that feel inevitable. Logos, typography, and palettes that command attention subtly."
  },
  {
    number: "03",
    title: "Spatial & Experiential",
    description: "Designing the physical and digital rooms where the work lives. Lighting, mood, architecture."
  },
  {
    number: "04",
    title: "Promotion",
    description: "Connecting the work with the right eyes. We don't shout; we make sure the whisper is heard."
  }
];

export default function Services() {
  return (
    <section id="approach" className="py-32 px-6 bg-card relative overflow-hidden">
      <div className="container mx-auto">
        <div className="mb-20">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">Our Approach</h2>
          <div className="w-full h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <span className="text-primary font-mono text-xl mb-8">{service.number}</span>
              <h3 className="text-2xl font-display font-semibold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
