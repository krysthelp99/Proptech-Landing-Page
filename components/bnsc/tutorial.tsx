"use client";

import { motion } from "framer-motion";
import { Search, Calendar, Activity, TrendingUp, Map } from "lucide-react";
import { PhoneMockup } from "./phone-mockup";

const tutorials = [
  {
    icon: Activity,
    title: "Real-Time Market Intelligence",
    description:
      "Stop guessing. Access live rental yields and PSF trends across Malaysia's top districts. We distill millions of data points into a single, actionable dashboard so you can spot your next big win in seconds.",
    align: "left" as const,
    screenType: "search" as const,
  },
  {
    icon: TrendingUp,
    title: "Predict the Future of Your Portfolio",
    description:
      "Don't just look at today’s price—understand tomorrow’s value. Our AI-driven engine benchmarks properties against neighborhood competitors and tracks development maturity to identify long-term winners before the market catches up.",
    align: "right" as const,
    screenType: "calendar" as const,
  },
  {
    icon: Map,
    title: "Asset Selection",
    description:
      "Move beyond basic listings. Our algorithm scans every district to find undervalued assets with massive appreciation potential. From historical growth patterns to future development pipelines, we show you exactly where the Smart Money is moving.",
    align: "left" as const,
    screenType: "analytics" as const,
  },
];

function MockupScreen({ type }: { type: "search" | "calendar" | "analytics" }) {
  return (
    <div className="h-full bg-background flex flex-col">
      {/* Search Header */}
      <div className="pt-8 px-4 pb-4 bg-background border-b border-border/50 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-foreground tracking-wide">9:41</span>
          <div className="flex gap-1.5">
            <div className="w-4 h-1.5 bg-foreground rounded-full" />
            <div className="w-4 h-1.5 bg-foreground/30 rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 custom-scrollbar">

        {type === "search" && (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-foreground">Find Properties</div>
            <div className="h-10 rounded-xl bg-card border border-border flex items-center px-3 gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Search location, type...</span>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-medium">All</div>
              <div className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-[10px]">Rent</div>
              <div className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-[10px]">Buy</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl bg-card border border-border overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20" />
                  <div className="p-2">
                    <div className="h-2 w-16 bg-foreground/10 rounded mb-1" />
                    <div className="h-2 w-12 bg-primary/30 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "calendar" && (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-foreground">Schedule Viewing</div>
            <div className="rounded-xl bg-card border border-border p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-foreground">January 2026</span>
                <div className="flex gap-1">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px]">&lt;</div>
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px]">&gt;</div>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-[8px] text-center mb-2">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <div key={i} className="text-muted-foreground">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 31 }).map((_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-full text-[9px] flex items-center justify-center ${i === 14
                      ? "bg-primary text-primary-foreground font-bold"
                      : i === 18 || i === 22
                        ? "bg-accent/20 text-accent"
                        : "hover:bg-secondary"
                      }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-primary/10 border border-primary/20 p-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <div className="text-[10px] font-medium text-foreground">Viewing Confirmed</div>
                  <div className="text-[9px] text-muted-foreground">Jan 15, 2026 at 2:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {type === "analytics" && (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-foreground">Analytics</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-card border border-border p-3">
                <div className="text-[9px] text-muted-foreground mb-1">Total Listings</div>
                <div className="text-lg font-bold text-foreground">247</div>
                <div className="text-[9px] text-green-500">+12.5%</div>
              </div>
              <div className="rounded-xl bg-card border border-border p-3">
                <div className="text-[9px] text-muted-foreground mb-1">Active Views</div>
                <div className="text-lg font-bold text-foreground">1.2K</div>
                <div className="text-[9px] text-green-500">+8.3%</div>
              </div>
            </div>
            <div className="rounded-xl bg-card border border-border p-3">
              <div className="text-[10px] font-medium text-foreground mb-2">Monthly Performance</div>
              <div className="h-24 flex items-end gap-1.5">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[8px] text-muted-foreground">
                <span>Jan</span>
                <span>Jun</span>
                <span>Dec</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Tutorial() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background" style={{ perspective: "1000px" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            See BNSC in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how our app simplifies every step of property management
          </p>
        </motion.div>

        <div className="space-y-24 lg:space-y-40">
          {tutorials.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`flex flex-col gap-12 lg:gap-20 items-center ${item.align === "left"
                ? "lg:flex-row"
                : "lg:flex-row-reverse"
                }`}
            >
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">
                  {item.description}
                </p>
              </div>
              <div className="flex-shrink-0">
                <PhoneMockup type={item.screenType} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
