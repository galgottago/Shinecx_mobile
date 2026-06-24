import { motion } from "framer-motion";

export default function Manifesto() {
  return (
    <section className="py-32 md:py-48 px-6 bg-background relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12"
        >
          <div className="md:col-span-4">
            <h2 className="text-sm uppercase tracking-widest text-primary font-semibold">Who We Are</h2>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight font-medium text-gradient">
              Mission critical projects demand precision control. We deliver both — with a legacy unmatched.
            </h3>
            <div className="mt-12 text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              <p className="mb-6">
                Twenty years of validation across the world's most accountable environments — nuclear research, naval submarine support, aerospace defense, and international government facilities. Shine brings that same standard to every project, without exception.
              </p>
              <p>
                From Los Alamos to Guam, from Malaysia to Georgia — we operate where the margin for error is zero and the documentation has to hold up to federal scrutiny. Our work doesn't just get signed off. It stays signed off.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-border"
        >
          {[
            { value: "20+", label: "Years of Validation" },
            { value: "7+", label: "Countries" },
            { value: "100%", label: "FAT / SAT Pass Rate" },
            { value: "9", label: "Platform Certifications" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl md:text-5xl font-bold text-gradient-chrome mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Awards strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex flex-wrap gap-4"
        >
          {["Tech of the Year", "Top Gun Award", "Team Player Award", "Bravo Win Together Award"].map((award) => (
            <span key={award} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "linear-gradient(135deg, #38bdf8, #e879f9)" }} />
              {award}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
