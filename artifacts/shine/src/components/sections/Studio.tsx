import { motion } from "framer-motion";
import studioImg from "@/assets/studio.png";

export default function Studio() {
  return (
    <section id="studio" className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden glass-panel">
          <div className="absolute inset-0">
            <img src={studioImg} alt="Creative Studio" className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>
          
          <div className="relative z-10 p-10 md:p-20 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">The Studio</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                Based in an old industrial loft where the light hits just right. This is where we brew ideas, debate kerning, and make things shine.
              </p>
              
              <div className="flex gap-4">
                <a href="#contact" className="px-6 py-3 bg-white text-black font-medium rounded-full hover:scale-105 transition-transform">
                  Visit Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
