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
                Twenty years of validation. Hundreds of mission-critical control systems signed off without compromise. Shine was built on the understanding that failure is not an option — and that understanding shapes every decision we make on every project.
              </p>
              <p>
                We operate in the world's most demanding industrial environments — oil and gas, power generation, LNG, petrochemical, steel, water — wherever precision control is the difference between a system that performs and one that fails.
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
            { value: "200+", label: "Projects Delivered" },
            { value: "30+", label: "Countries" },
            { value: "20+", label: "Years of Validation" },
            { value: "100%", label: "FAT / SAT Pass Rate" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl md:text-5xl font-bold text-gradient-chrome mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
