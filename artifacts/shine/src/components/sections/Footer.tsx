import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" className="pt-32 pb-10 px-6 bg-background relative border-t border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
          <div className="md:col-span-6">
            <h2 className="font-display text-5xl md:text-7xl font-bold mb-8">
              Let's make something <span className="text-primary italic">brilliant.</span>
            </h2>
            <a href="mailto:hello@shine.studio" className="text-2xl md:text-4xl text-muted-foreground hover:text-white transition-colors border-b border-transparent hover:border-white pb-2 inline-block">
              hello@shine.studio
            </a>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-sm text-muted-foreground">Social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Are.na</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-sm text-muted-foreground">Location</h4>
            <address className="not-italic text-lg text-muted-foreground space-y-1">
              <p>42 Luminous Way</p>
              <p>Creative District</p>
              <p>10012</p>
            </address>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Shine Studio. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <img src="/shine-logo.png" alt="Shine" className="h-8 w-auto object-contain opacity-20" />
          </div>
          <p className="mt-4 md:mt-0">Designed to be remembered.</p>
        </div>
      </div>
    </footer>
  );
}
