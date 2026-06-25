import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import shineLogo from "/shine-logo.png";

const CAPABILITY_PDF_URL = "https://drive.google.com/file/d/1GVr_GziIibd302A6SlROKE7thNsZW8DZ/view?usp=drivesdk";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-10" />
        {/* Chrome ambient glow */}
        <div className="absolute inset-0 z-10" style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(56,189,248,0.08) 0%, rgba(232,121,249,0.06) 50%, transparent 70%)"
        }} />
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={heroBg}
          alt="Luminous abstract background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-20 px-6 mx-auto flex flex-col items-center text-center mt-20">
        {/* Brand Logo — large, prominent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <img
            src={shineLogo}
            alt="Shine"
            className="h-40 md:h-56 lg:h-72 w-auto object-contain mx-auto"
            style={{
              filter: "drop-shadow(0 0 40px rgba(129,140,248,0.45)) drop-shadow(0 0 80px rgba(232,121,249,0.2))"
            }}
          />
        </motion.div>

        {/* Tagline from brand */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="text-base md:text-lg tracking-[0.3em] uppercase font-semibold mb-6 text-gradient-gold"
        >
          Commissioning &amp; Validation
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto font-light leading-relaxed mb-4"
        >
          Mission critical projects. Precision control. A legacy of validation
          twenty years in the making — and unmatched in the field.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-5"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-base overflow-hidden transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 40%, #e879f9 70%, #fb7185 100%)",
              color: "#fff",
            }}
          >
            <span className="relative z-10">Let's Work Together</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-base glass-panel border border-white/10 hover:border-white/25 transition-all text-white/80 hover:text-white"
          >
            Explore the Archive
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href={CAPABILITY_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Capability Statement
          </a>

          <span className="hidden sm:block text-white/20">·</span>

          {/* Beta app sign-up — swap href when live */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors text-gradient-chrome hover:opacity-80"
          >
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse" style={{ background: "linear-gradient(135deg, #38bdf8, #e879f9)" }} />
            Sign up — App Beta Coming Soon
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2"
            style={{ background: "linear-gradient(to bottom, #38bdf8, #e879f9)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
