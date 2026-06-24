import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(56,189,248,0.05) 0%, transparent 60%)"
      }} />

      <div className="container mx-auto relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="text-center mb-14"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">Let's Work Together</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
            Request a <span className="text-gradient-chrome">Quote</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a mission-critical project that needs commissioning or validation? Send a message and Bobbi Jo will respond within one business day.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15 }}
          action="https://formsubmit.co/71wagon@gmail.com"
          method="POST"
          className="space-y-5"
        >
          <input type="hidden" name="_subject" value="New inquiry from Shine portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value="https://shine.replit.app/?submitted=true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">
              Company <span className="normal-case text-xs opacity-60">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Company or organization"
              className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              placeholder="Tell me about your project — facility type, scope, timeline, and any specific requirements..."
              className="w-full px-4 py-3 rounded-xl bg-card border border-white/10 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-4 rounded-full font-medium text-base transition-all hover:scale-105 text-white"
              style={{
                background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 40%, #e879f9 70%, #fb7185 100%)",
              }}
            >
              Send Inquiry
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
