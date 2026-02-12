"use client";

import React from "react"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import Image from "next/image";

interface PhoneMockupProps {
  children?: ReactNode;
  className?: string;
  type?: "search" | "calendar" | "analytics";
}

export function PhoneMockup({ children, className = "", type }: PhoneMockupProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const getImageSrc = () => {
    switch (type) {
      case "search":
        return "/screens/dashboard-portrait.png";
      case "calendar":
        return "/screens/ai-analysis-portrait.png";
      case "analytics":
        return "/screens/growth-card-portrait.png";
      default:
        return "/screens/dashboard-portrait.png";
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      {/* Phone Frame */}
      <div
        className="relative w-56 sm:w-64 lg:w-72 aspect-[9/19.5]"
        style={{ transform: "translateZ(50px)" }}
      >
        <Image
          src={getImageSrc()}
          alt="BNSC App Screen"
          fill
          className=""
          priority
        />
      </div>

      {/* Shadow underneath */}
      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/20 blur-xl rounded-full"
        style={{ transform: "translateZ(-20px)" }}
      />
    </motion.div>
  );
}
