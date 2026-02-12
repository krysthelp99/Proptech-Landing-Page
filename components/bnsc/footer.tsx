"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Apple, PlayCircle } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About", href: "#about" },
    { name: "Careers", href: "#" },
    { name: "Support", href: "#" },
    { name: "Blog", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-secondary/50 overflow-hidden pb-24">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="text-[20vw] font-bold tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(0,0,0,0.06)",
          }}
        >
          BNSC
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#" className="text-2xl font-bold text-foreground">
              BNSC
            </a>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Simplifying property management for Miri&apos;s real estate market.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <h3 className="font-semibold text-foreground mb-4">Download</h3>
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-12 rounded-xl bg-transparent"
            >
              <Apple className="h-5 w-5" />
              <div className="text-left">
                <div className="text-[10px] leading-tight text-muted-foreground">
                  Download on the
                </div>
                <div className="text-sm font-medium">App Store</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-12 rounded-xl bg-transparent"
            >
              <PlayCircle className="h-5 w-5" />
              <div className="text-left">
                <div className="text-[10px] leading-tight text-muted-foreground">
                  Get it on
                </div>
                <div className="text-sm font-medium">Google Play</div>
              </div>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-border"
        >
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} BNSC. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
