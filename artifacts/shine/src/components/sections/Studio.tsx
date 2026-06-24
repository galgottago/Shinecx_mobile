import { motion } from "framer-motion";
import studioImg from "@/assets/studio.png";

export default function Studio() {
  return (
    <section id="studio" className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden glass-panel">
          <div className="absolute inset-0">
            <img
              src={studioImg}
              alt="Shine field team on-site"
              className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>

          <div className="relative z-10 p-10 md:p-20 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Global Reach</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
                Our teams are deployed wherever the work is. From the Gulf to the Pacific, from sub-Saharan Africa to Northern Europe — we operate in demanding environments and remote locations as a matter of course.
              </p>
              <p className="text-base text-muted-foreground mb-10 leading-relaxed">
                Every project, regardless of geography, receives the same level of preparation, technical rigour, and accountability. We don't send juniors to difficult jobs. We send the right people.
              </p>

              <div className="flex gap-4">
                <a
                  href="#contact"
                  className="px-6 py-3 font-medium rounded-full text-white transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #e879f9 100%)" }}
                >
                  Discuss a Project
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
