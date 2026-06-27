import { motion } from "framer-motion";
import { Heart, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 bg-background relative border-t border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-6">
            <h2 className="font-display text-5xl md:text-7xl font-bold mb-8">
              Have a mission-critical project that needs <span className="text-gradient-chrome">commissioning?</span>
            </h2>
            <a
              href="mailto:ShineBrighter@gmail.com"
              className="text-2xl md:text-4xl text-muted-foreground hover:text-white transition-colors border-b border-transparent hover:border-white pb-2 inline-block"
            >
              ShineBrighter@gmail.com
            </a>
            <p className="mt-4 text-muted-foreground">Morgan Hill, CA &nbsp;·&nbsp; 408-781-9547</p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-sm text-muted-foreground">Services</h4>
            <ul className="space-y-4">
              <li><span className="text-lg text-muted-foreground">FAT / SAT</span></li>
              <li><span className="text-lg text-muted-foreground">Control System Commissioning</span></li>
              <li><span className="text-lg text-muted-foreground">Validation & Documentation</span></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-sm text-muted-foreground">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://www.linkedin.com/in/bobbi-jo-smith-ba477638"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors text-lg"
                  aria-label="Bobbi Jo's LinkedIn profile"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:ShineBrighter@gmail.com" className="hover:text-primary transition-colors text-lg text-muted-foreground">
                  Email
                </a>
              </li>
              <li>
                {/* Donate placeholder — swap href when live */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-lg transition-colors hover:opacity-80"
                  style={{ color: "#e879f9" }}
                >
                  <Heart className="w-4 h-4 fill-current" />
                  Donate to Shine Charity
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Shine Commissioning & Validation. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <img src="/shine-logo.png" alt="Shine" className="h-8 w-auto object-contain opacity-20" />
          </div>
          <p className="mt-4 md:mt-0">Built to perform. Validated to prove it.</p>
        </div>
      </div>
    </footer>
  );
}
