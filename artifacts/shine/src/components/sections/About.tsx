import { motion } from "framer-motion";
import { Download } from "lucide-react";

const strengths = [
  "BAS / DDC Controls",
  "Metrology & Calibration Labs",
  "Cleanrooms & Controlled Environments",
  "Mission-Critical Facilities",
  "Commissioning & Start-Up",
  "Point-to-Point Checkout",
  "Controls Programming",
  "Sensor Calibration",
  "Sequence of Operations",
  "Audit-Ready Documentation",
  "Project Leadership",
  "Site Supervision",
];

const CAPABILITY_PDF_URL = "https://drive.google.com/file/d/1GVr_GziIibd302A6SlROKE7thNsZW8DZ/view?usp=drivesdk";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-card relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 50% at 80% 50%, rgba(232,121,249,0.04) 0%, transparent 60%)"
      }} />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">

          {/* Left — Identity */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9 }}
            className="md:col-span-5"
          >
            {/* Headshot */}
            <div className="mb-10">
              <div
                className="relative mx-auto md:mx-0 w-48 h-48 rounded-2xl overflow-hidden mb-8"
                style={{
                  boxShadow: "0 0 40px rgba(129,140,248,0.25), 0 0 80px rgba(232,121,249,0.12)",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
              >
                <img
                  src="/bobbi-jo-headshot.png"
                  alt="Bobbi Jo Smith"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.4) 100%)"
                }} />
              </div>
            </div>

            {/* Name block */}
            <div className="mb-10">
              <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">The Specialist</p>
              <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-3">
                Bobbi Jo<br />
                <span className="text-gradient-chrome">Smith</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mt-4">
                Senior Mission-Critical Controls, BAS &amp; Metrology Facilities Specialist
              </p>
            </div>

            {/* Capability Statement Download */}
            <div className="mb-10">
              <a
                href={CAPABILITY_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium glass-panel border border-white/15 hover:border-primary/50 transition-all text-white/80 hover:text-white group"
              >
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                View Capability Statement
              </a>
            </div>

            {/* Career line */}
            <div className="space-y-4 border-l-2 pl-6" style={{ borderColor: "rgba(129,140,248,0.3)" }}>
              {[
                { company: "Honeywell", period: "2024 – 2026", role: "Lead Advanced Technician" },
                { company: "Precision Environments", period: "2019 – 2023", role: "Controls Technician / Site Superintendent" },
                { company: "BCI Building Controls", period: "2016 – 2019", role: "Controls Technician II" },
                { company: "Trane", period: "2011 – 2016", role: "Controls Technician" },
                { company: "MARTA", period: "2007 – 2011", role: "HVAC / Controls Technician" },
                { company: "Johnson Controls", period: "2002 – 2007", role: "O&M Specialist III" },
              ].map((item) => (
                <div key={item.company}>
                  <p className="text-white font-medium text-sm">{item.company}</p>
                  <p className="text-muted-foreground text-xs">{item.role} &nbsp;·&nbsp; {item.period}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Bio + strengths */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="md:col-span-7"
          >
            <blockquote className="font-display text-2xl md:text-3xl leading-snug text-white/90 mb-10 font-medium">
              "Hands-on field execution combined with project leadership, customer-facing technical support, and documentation discipline — across every environment where failure is not an option."
            </blockquote>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              With 20+ years spanning Honeywell, Precision Environments, Trane, MARTA, and Johnson Controls, Bobbi Jo has built a career in the environments that demand the most — government, defense, naval, aerospace, healthcare, data centers, cleanrooms, and international metrology labs.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Combining deep BAS/DDC programming knowledge with hands-on field trades, project management, and the ability to operate independently on remote or classified sites, she brings a rare combination of technical depth and accountability to every engagement.
            </p>

            {/* CTA — scroll to contact */}
            <div className="mb-12">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-base transition-all hover:scale-105 text-white"
                style={{
                  background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 40%, #e879f9 70%, #fb7185 100%)",
                }}
              >
                Let's Work Together
              </a>
            </div>

            {/* Core strengths */}
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-5">Core Strengths</p>
            <div className="flex flex-wrap gap-2">
              {strengths.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-full text-xs font-medium glass-panel border border-white/10 text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
