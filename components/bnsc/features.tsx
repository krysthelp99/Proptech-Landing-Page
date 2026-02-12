"use client";

import { Video, ShieldCheck, MessageSquare, Bell, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    id: "growth",
    title: "Average Growth",
    icon: TrendingUp,
    description: "Properties listed on BNSC see an average of 57.6% more engagement compared to traditional listings.",
    stat: "+57.6%",
    visualIcon: TrendingUp,
    color: "bg-emerald-500", // Emerald Green
    tabLabel: "Growth Analytics"
  },
  {
    id: "tours",
    title: "Immersive 360° Tours",
    icon: Video,
    description: "Explore properties from anywhere in the world as if you were standing in the room.",
    visualIcon: Video,
    color: "bg-orange-500", // Sunset Orange
    tabLabel: "Virtual Tours"
  },
  {
    id: "secure",
    title: "Encrypted Transactions",
    icon: ShieldCheck,
    description: "Close deals with confidence using our bank-grade, end-to-end encrypted payment gateway.",
    visualIcon: ShieldCheck,
    color: "bg-blue-600", // Royal Blue
    tabLabel: "Secure Payments"
  },
  {
    id: "chat",
    title: "Instant Agent Access",
    icon: MessageSquare,
    description: "Skip the emails. Chat directly with verified property experts in real-time.",
    visualIcon: MessageSquare,
    color: "bg-rose-600", // Crimson
    tabLabel: "Direct Messaging"
  },
  {
    id: "alerts",
    title: "AI-Powered Notifications",
    icon: Bell,
    description: "Get notified the second a property matching your exact criteria hits the market.",
    visualIcon: Bell,
    color: "bg-violet-600", // Violet
    tabLabel: "Smart Alerts"
  },
];

export function Features() {
  return (
    <div id="features" className="relative bg-[#FAFAFA] pt-20 pb-40">
      <div className="sticky top-0 z-20 pb-12 pt-12 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Powerful Features
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Everything you need to manage properties efficiently
        </p>
      </div>

      <div className="relative w-full px-4 pb-40">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className="sticky mx-auto mb-12 transition-all duration-500 ease-out w-full max-w-5xl"
            style={{
              top: `${190 + index * 55}px`, // Dynamic top value for perfect stacking
              zIndex: 10 + index,          // Explicit z-stacking
              transform: `scale(${1 + index * 0.02})` // Progressive scaling for depth
            }}
          >
            {/* The Colored Tab (Folder Lip) */}
            <div className={cn(
              "h-12 w-48 sm:w-64 rounded-t-2xl ml-4 sm:ml-8 flex items-center px-6 shadow-sm relative",
              feature.color
            )}>
              <span className="text-white text-xs font-bold uppercase tracking-wider opacity-90">
                0{index + 1} — {feature.tabLabel}
              </span>
            </div>

            {/* The Main Card Body */}
            <div className="bg-white rounded-3xl rounded-tl-none shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-0 border border-slate-100 overflow-hidden relative -mt-px h-auto min-h-[450px]">
              <div className="flex flex-col md:flex-row h-full">
                {/* Left Column: Content */}
                <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                  <div className={cn("inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-opacity-10 mb-6", feature.color)}>
                    <feature.icon className={cn("h-7 w-7", feature.color.replace('bg-', 'text-'))} />
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 leading-tight">
                    {feature.title}
                  </h3>

                  <p className="text-lg text-slate-500 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {feature.stat ? (
                    <div className="mt-auto">
                      <span className={cn("text-5xl font-bold tracking-tighter", feature.color.replace('bg-', 'text-'))}>
                        {feature.stat}
                      </span>
                    </div>
                  ) : (
                    <button className={cn("mt-auto text-base font-bold transition-all flex items-center gap-2 hover:gap-4 w-fit", feature.color.replace('bg-', 'text-'))}>
                      Learn more <span aria-hidden="true">&rarr;</span>
                    </button>
                  )}
                </div>

                {/* Right Column: Visual Placeholder */}
                <div className="flex-1 bg-slate-50 border-t md:border-t-0 md:border-l border-slate-100 relative overflow-hidden group min-h-[300px] md:min-h-auto">
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />

                  {/* Abstract UI Representation */}
                  <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
                    <div className="relative w-full h-full bg-white rounded-xl shadow-lg border border-slate-200 p-6 flex flex-col gap-4 transition-transform duration-700 hover:scale-[1.02]">
                      {/* Mock Header */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div className="flex gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                        </div>
                      </div>

                      {/* Content Skeleton */}
                      <div className="space-y-4 pt-2 flex-1 flex flex-col">
                        <div className="flex gap-4 items-center">
                          <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0" />
                          <div className="space-y-2 flex-1">
                            <div className="h-2.5 w-3/4 bg-slate-100 rounded-full" />
                            <div className="h-2.5 w-1/2 bg-slate-100 rounded-full" />
                          </div>
                        </div>

                        <div className="flex-1 w-full bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-center overflow-hidden relative">
                          <feature.visualIcon className={cn("w-16 h-16 opacity-10", feature.color.replace('bg-', 'text-'))} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spacer to allow full scroll of last card */}
      <div className="h-20" />
    </div>
  );
}
