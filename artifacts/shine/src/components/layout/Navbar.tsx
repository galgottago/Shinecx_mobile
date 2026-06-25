import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Link } from "wouter";
import shineLogo from "/shine-logo.png";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 flex items-center justify-between pointer-events-none"
    >
      <Link href="/" className="pointer-events-auto group">
        <img
          src={shineLogo}
          alt="Shine"
          className="h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(129,140,248,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(232,121,249,0.6)] transition-all duration-300"
        />
      </Link>

      <nav className="hidden md:flex items-center gap-8 pointer-events-auto glass-panel px-6 py-3 rounded-full">
        {["Work", "Approach", "Codebooks", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {item}
          </a>
        ))}
        {/* Donate placeholder — swap href when live */}
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: "#e879f9" }}
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
          Donate
        </a>
      </nav>

      {/* Beta sign-up CTA */}
      <a
        href="#"
        className="hidden md:inline-flex pointer-events-auto items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 hover:opacity-90"
        style={{ background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #e879f9 100%)" }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        Sign Up — Beta
      </a>

      <button className="md:hidden pointer-events-auto w-10 h-10 flex flex-col items-center justify-center gap-1.5 glass-panel rounded-full">
        <span className="w-4 h-0.5 bg-foreground block" />
        <span className="w-4 h-0.5 bg-foreground block" />
      </button>
    </motion.header>
  );
}
