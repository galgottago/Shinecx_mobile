import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AUTO_DISMISS_MS = 8000;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [progress, setProgress] = useState(100);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number>(0);

  function startTimer() {
    startRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const remaining = Math.max(0, 100 - (elapsed / AUTO_DISMISS_MS) * 100);
      setProgress(remaining);
      if (remaining === 0) {
        dismiss();
      }
    }, 50);
  }

  function dismiss() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setSubmitted(false);
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("submitted") === "true") {
      setSubmitted(true);
      setProgress(100);
      params.delete("submitted");
      const newUrl =
        window.location.pathname +
        (params.toString() ? "?" + params.toString() : "") +
        window.location.hash;
      window.history.replaceState({}, "", newUrl);
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        setTimeout(() => contactEl.scrollIntoView({ behavior: "smooth" }), 100);
      }
      setTimeout(() => startTimer(), 150);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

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

        <AnimatePresence>
          {submitted && (
            <motion.div
              key="thank-you"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="mb-8 rounded-2xl border border-primary/30 bg-primary/10 overflow-hidden"
            >
              <div className="px-6 py-5 flex items-start gap-4">
                <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 60%, #e879f9 100%)" }}>
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                    <path fillRule="evenodd" d="M16.704 5.296a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.296-7.29a1 1 0 011.408.004z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white text-base">Message received — thank you!</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Bobbi Jo will be in touch within one business day.
                  </p>
                </div>
                <button
                  onClick={dismiss}
                  aria-label="Dismiss"
                  className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-muted-foreground hover:text-white hover:bg-white/10 transition-colors -mt-0.5 -mr-1"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path d="M6.293 6.293a1 1 0 011.414 0L10 8.586l2.293-2.293a1 1 0 111.414 1.414L11.414 10l2.293 2.293a1 1 0 01-1.414 1.414L10 11.414l-2.293 2.293a1 1 0 01-1.414-1.414L8.586 10 6.293 7.707a1 1 0 010-1.414z" />
                  </svg>
                </button>
              </div>
              <div className="h-0.5 bg-white/5">
                <div
                  className="h-full transition-none"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #38bdf8, #818cf8, #e879f9)",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15 }}
          action="https://formsubmit.co/ShineBrighter@gmail.com"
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
