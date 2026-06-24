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
            <h2 className="text-sm uppercase tracking-widest text-primary font-semibold">The Manifesto</h2>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight font-medium text-gradient">
              We believe in work that glows. Not loud, not overwhelming—just undeniable quality that radiates from within.
            </h3>
            <div className="mt-12 text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              <p className="mb-6">
                Shine isn't an agency; it's a curated ecosystem. We don't take on every project, only the ones that have a spark. Then, we fan the flames.
              </p>
              <p>
                From spatial design to editorial publishing, from ceramic arts to digital experiences—our medium changes, but our signature remains. Luminous, refined, and deeply considered.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
