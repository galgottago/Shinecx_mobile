import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex items-center justify-between pointer-events-none"
    >
      <Link href="/" className="pointer-events-auto group">
        <div className="font-display font-bold text-2xl tracking-tighter relative">
          SHINE
          <span className="absolute -right-2 top-0 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </div>
      </Link>

      <nav className="hidden md:flex items-center gap-8 pointer-events-auto glass-panel px-6 py-3 rounded-full">
        {["Work", "Studio", "Approach", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

      <button className="md:hidden pointer-events-auto w-10 h-10 flex flex-col items-center justify-center gap-1.5 glass-panel rounded-full">
        <span className="w-4 h-0.5 bg-foreground block" />
        <span className="w-4 h-0.5 bg-foreground block" />
      </button>
    </motion.header>
  );
}
