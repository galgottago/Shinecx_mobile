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
              Precision-driven commissioning and validation — delivered anywhere in the world.
            </h3>
            <div className="mt-12 text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              <p className="mb-6">
                Shine specialises in the commissioning and validation of control systems for complex industrial projects. From factory acceptance testing through to final site handover, we ensure every system performs exactly as specified.
              </p>
              <p>
                We operate globally — oil and gas, power generation, water treatment, manufacturing, and beyond. Whatever the sector, whatever the geography, we bring the same rigour and accountability to every project we take on.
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
            { value: "15+", label: "Years Experience" },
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
