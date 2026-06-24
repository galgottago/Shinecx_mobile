import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "BAS / DDC Commissioning",
    description: "Full-lifecycle commissioning of Building Automation and Direct Digital Control systems. From sequence of operations through point-to-point checkout, startup, fine-tuning, and customer turnover."
  },
  {
    number: "02",
    title: "Metrology & Calibration Lab Buildout",
    description: "Specialist delivery of metrology and calibration laboratory environments. Controls programming, certification protocols, sensor calibration, and A2LA 17025-grade documentation for government, defense, and research facilities."
  },
  {
    number: "03",
    title: "Point-to-Point Validation",
    description: "Systematic verification of every control loop, interlock, sensor, and alarm. Audit-ready documentation at every step — from FAT through SAT to final customer sign-off and turnover."
  },
  {
    number: "04",
    title: "Controls Programming & Integration",
    description: "Programming across Honeywell, Trane, JCI Metasys, Niagara 4, Siemens, Schneider EBO, and Delta DDC platforms. BACnet, Modbus, LonWorks, and Ethernet/IP integration including third-party vendor tie-ins."
  }
];

const platforms = [
  "Honeywell CPO", "Honeywell Forge", "Trane Tracer SC", "Trane Summit",
  "JCI Metasys", "Siemens Apogee 600", "Niagara 4 / Tridium",
  "Schneider EcoStruxure EBO", "Delta DDC", "Distech"
];

const certifications = [
  "A2LA ISO/IEC 17025 Accredited",
  "EcoStruxure Building Operation — Advanced Technician",
  "Niagara 4 Certified",
  "Honeywell CPO Certified",
  "Trane Tracer & Summit Certified",
  "Distech Certified",
  "EPA 608 Universal Refrigeration",
  "OSHA 40-Hour",
  "Procore Certified Field Worker",
];

export default function Services() {
  return (
    <section id="approach" className="py-32 px-6 bg-card relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(56,189,248,0.04) 0%, transparent 70%)"
      }} />

      <div className="container mx-auto relative z-10">
        <div className="mb-20">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">Services</h2>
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
              <h3 className="text-xl font-display font-semibold mb-4 leading-snug">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 pt-16 border-t border-border"
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Platforms & Systems</p>
          <div className="flex flex-wrap gap-3 mb-16">
            {platforms.map((p) => (
              <span key={p} className="px-4 py-2 rounded-full glass-panel border border-white/10 text-sm text-muted-foreground">
                {p}
              </span>
            ))}
          </div>

          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Certifications</p>
          <div className="flex flex-wrap gap-3">
            {certifications.map((c) => (
              <span key={c} className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)", color: "rgba(255,255,255,0.7)" }}>
                {c}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Sectors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 pt-16 border-t border-border"
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Sectors Served</p>
          <div className="flex flex-wrap gap-3">
            {[
              "Government / DOE",
              "U.S. Defense & Naval",
              "Aerospace",
              "National Research Laboratories",
              "Healthcare",
              "Data Centers",
              "Cleanrooms",
              "Metrology & Calibration",
              "Municipal",
              "International Defense",
              "Transportation",
            ].map((sector) => (
              <span key={sector} className="px-4 py-2 rounded-full glass-panel border border-white/10 text-sm text-muted-foreground">
                {sector}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
