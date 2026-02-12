"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Apple, Play } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  showContent?: boolean;
}

export function Hero({ showContent = true }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: background moves slower (0.3x) than foreground
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  // Foreground moves faster and fades out
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const foregroundOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden m-0 p-0"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y: backgroundY }}
      >
        <Image
          src="/images/hero-skyline.jpg"
          alt="Modern city skyline with glass skyscrapers"
          fill
          priority
          className="object-cover object-center scale-110"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay for text legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      <div className="absolute inset-0 -z-10 bg-primary/5" />

      {/* Foreground Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: showContent ? 1 : 0, x: showContent ? 0 : -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ y: foregroundY, opacity: showContent ? foregroundOpacity : 0 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance drop-shadow-sm">
              Property Management,{" "}
              <span className="text-primary">Simplified.</span>
            </h1>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-xl drop-shadow-sm">
              The all-in-one tool for Malaysia&apos;s real estate market. Find properties,
              book viewings, and manage your inventory with ease.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full px-8 gap-2 shadow-lg">
                <Apple className="h-5 w-5" />
                Download App
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 gap-2 bg-background/80 backdrop-blur-sm shadow-lg border-border/50"
              >
                <Play className="h-5 w-5" />
                Watch Demo
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-foreground/70">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm border-2 border-background flex items-center justify-center text-xs font-medium shadow-sm"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="drop-shadow-sm">Trusted by 1,000+ agents</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ y: foregroundY, opacity: showContent ? foregroundOpacity : 0 }}
            className="relative"
          >
            <div className="relative mx-auto w-64 sm:w-72 lg:w-80">
              <div className="aspect-[9/19] relative">
                <Image
                  src="/screens/hero.png"
                  alt="BNSC App Dashboard"
                  fill
                  className=""
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
