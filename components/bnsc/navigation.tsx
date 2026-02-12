"use client";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
];

interface NavigationProps {
  showContent?: boolean;
}

export function Navigation({ showContent = true }: NavigationProps) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: showContent ? 0 : 100, opacity: showContent ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="pointer-events-auto flex items-center justify-between gap-4 sm:gap-8 rounded-full bg-background/80 backdrop-blur-md border border-border/50 px-6 py-3 shadow-2xl max-w-full overflow-x-auto sm:overflow-visible no-scrollbar"
      >
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-tight text-foreground whitespace-nowrap"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          BNSC
        </a>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${isActive
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector(link.href);
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Mobile Links (Simplified for space constraints on small screens, users might click logo for home) */}
        {/* For now, adhering strictly to the request of showing these links inside the pill. On mobile, we might hide them or make the pill scrollable. */}

        {/* CTA Button */}
        <Button
          className="rounded-full px-6 font-semibold shadow-lg bg-foreground text-background hover:bg-foreground/90 whitespace-nowrap"
        >
          Download Now
        </Button>
      </motion.nav>
    </div>
  );
}
