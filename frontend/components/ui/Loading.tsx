
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type LoadingProps = {
  message?: string;
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
};

export default function Loading({
  message = "Preparing your experience...",
  fullScreen = false,
  size = "md",
}: LoadingProps) {
  const dimensions = {
    sm: "h-10 w-10 text-lg",
    md: "h-14 w-14 text-2xl",
    lg: "h-16 w-16 text-3xl",
  };

  const containerClass = fullScreen
    ? "min-h-screen"
    : "min-h-[300px]";

  return (
    <div
      className={`flex ${containerClass} w-full flex-col items-center justify-center bg-[#FAFAFA] px-6`}
      role="status"
      aria-live="polite"
    >
      {/* Brand loader */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute h-20 w-20 rounded-full border border-primary-200"
          animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className={`p-3 relative flex items-center justify-center rounded-2xl bg-[#171717] font-bold text-white shadow-xl shadow-primary-500/10 ${dimensions[size]}`}
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image src="/logo.png" alt="Dev Center Logo" width={40} height={40} />
          <motion.span
            className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-primary-500 ring-4 ring-[#FAFAFA]"
            animate={{ scale: [1, 0.7, 1] }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />
        </motion.div>
      </div>

      {/* Brand name */}
      <div className="mt-7 flex items-center gap-1">
        <span className="text-lg font-bold tracking-tight text-[#171717]">
          Dev Center
        </span>
        <span className="text-lg font-bold text-primary-600">.</span>
      </div>

      {/* Loading message */}
      <p className="mt-2 text-sm text-gray-500">{message}</p>

      {/* Progress indicator */}
      <div className="mt-6 h-1 w-36 overflow-hidden rounded-full bg-gray-200">
        <motion.div
          className="h-full w-1/2 rounded-full bg-primary-600"
          animate={{ x: ["-100%", "200%"] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <span className="sr-only">Loading, please wait</span>
    </div>
  );
}
