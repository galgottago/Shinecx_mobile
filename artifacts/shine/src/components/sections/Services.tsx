import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Factory Acceptance Testing",
    description: "Rigorous FAT execution at the vendor's facility. We verify every control loop, interlock, and alarm function before a single piece of equipment leaves the factory floor."
  },
  {
    number: "02",
    title: "Site Acceptance Testing",
    description: "On-site SAT commissioning from pre-commissioning checks through to live system handover. We coordinate across disciplines to ensure a clean, documented sign-off."
  },
  {
    number: "03",
    title: "Control System Commissioning",
    description: "Full lifecycle commissioning of DCS, PLC, SCADA, and SIS platforms. We work across all major vendors and are experienced in the most demanding industrial environments."
  },
  {
    number: "04",
    title: "Validation & Documentation",
    description: "Complete validation protocols, traceability matrices, and as-built documentation packages. Every project leaves a clear, auditable record that stands up to regulatory scrutiny."
  }
];

export default function Services() {
  return (
    <section id="approach" className="py-32 px-6 bg-card relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(56,189,248,0.04) 0%, transparent 70%)"
      }} />

      <div className="container mx-auto relative z-10">
        <div className="mb-20">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">Our Services</h2>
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

        {/* Industries */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 pt-16 border-t border-border"
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Industries We Serve</p>
          <div className="flex flex-wrap gap-3">
            {[
              "Oil & Gas",
              "Power Generation",
              "Water & Wastewater",
              "Petrochemical",
              "LNG",
              "Steel & Metals",
              "Pharmaceuticals",
              "Mining",
              "Renewables",
            ].map((industry) => (
              <span
                key={industry}
                className="px-4 py-2 rounded-full glass-panel border border-white/10 text-sm text-muted-foreground"
              >
                {industry}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
