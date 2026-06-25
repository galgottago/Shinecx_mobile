import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const categories = [
  {
    id: "state",
    label: "State",
    color: "#38bdf8",
    description: "State-level building, mechanical, and controls codes referenced in commissioning and validation work.",
    resources: [
      { title: "California Title 24 — Building Energy Standards", href: "#" },
      { title: "California Title 19 — Public Safety", href: "#" },
      { title: "State Mechanical Code Reference", href: "#" },
      { title: "State Electrical Code Reference", href: "#" },
    ],
  },
  {
    id: "federal",
    label: "Federal",
    color: "#818cf8",
    description: "Federal standards, codes, and guidelines governing mission-critical facility commissioning.",
    resources: [
      { title: "ASHRAE Guideline 0 — Commissioning Process", href: "#" },
      { title: "ASHRAE 90.1 — Energy Standard", href: "#" },
      { title: "NFPA 70 — National Electrical Code", href: "#" },
      { title: "NFPA 72 — Fire Alarm & Signaling Code", href: "#" },
    ],
  },
  {
    id: "dod",
    label: "DOD",
    color: "#e879f9",
    description: "Department of Defense unified facilities criteria, metrology standards, and defense installation commissioning requirements.",
    resources: [
      { title: "UFC 1-200-02 — High Performance & Sustainable Building", href: "#" },
      { title: "UFC 3-410-01 — HVAC Control Systems", href: "#" },
      { title: "MIL-STD-45662A — Calibration System Requirements", href: "#" },
      { title: "NAVSEA Metrology & Calibration Program", href: "#" },
    ],
  },
  {
    id: "doe",
    label: "DOE",
    color: "#D4AF37",
    description: "Department of Energy orders, standards, and technical guidelines for national laboratory and nuclear facility environments.",
    resources: [
      { title: "DOE Order 414.1 — Quality Assurance", href: "#" },
      { title: "DOE Order 420.1 — Facility Safety", href: "#" },
      { title: "DOE-STD-1066 — Fire Protection Design Criteria", href: "#" },
      { title: "DOE Metrology & Calibration Standards", href: "#" },
    ],
  },
];

export default function Codebooks() {
  return (
    <section id="codebooks" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 40% at 20% 50%, rgba(56,189,248,0.03) 0%, transparent 60%)"
      }} />

      <div className="container mx-auto relative z-10">
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-3">Reference Library</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">Codebook Archive</h2>
            </div>
            <p className="text-muted-foreground mt-4 md:mt-0 max-w-sm text-sm leading-relaxed">
              Standards, codes, and regulatory references used across state, federal, DOD, and DOE commissioning and validation engagements.
            </p>
          </div>
          <div className="w-full h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: catIndex * 0.1 }}
              className="glass-panel rounded-2xl p-8 border border-white/5"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{ background: `${cat.color}18`, color: cat.color, border: `1px solid ${cat.color}35` }}
                >
                  {cat.label}
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">{cat.description}</p>

              {/* Resource links */}
              <ul className="space-y-3">
                {cat.resources.map((resource) => (
                  <li key={resource.title}>
                    <a
                      href={resource.href}
                      className="group flex items-center justify-between gap-4 p-3 rounded-xl transition-all hover:bg-white/5 border border-transparent hover:border-white/10"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 flex-shrink-0 text-muted-foreground group-hover:text-white transition-colors" style={{ color: cat.color + "99" }} />
                        <span className="text-sm text-muted-foreground group-hover:text-white transition-colors truncate">
                          {resource.title}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>

              {/* Placeholder note */}
              <p className="mt-6 text-xs text-muted-foreground/50 italic">
                Links active upon release — placeholder
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
