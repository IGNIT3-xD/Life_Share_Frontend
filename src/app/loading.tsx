"use client";

import { Ambulance } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function Loading() {
  const reduced = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex h-dvh w-full items-center justify-center bg-white"
    >
      <div className="flex w-60 flex-col items-center">
        <Ambulance
          className="mb-6 h-7 w-7 text-[#B15A36]"
          strokeWidth={1.75}
          aria-hidden
        />

        <div className="relative h-px w-full overflow-hidden bg-neutral-200">
          <motion.div
            className="absolute inset-y-0 w-1/3 bg-neutral-900"
            animate={reduced ? { x: "30%" } : { x: ["-100%", "300%"] }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </div>

        <p className="mt-4 font-graphik text-sm text-neutral-500">
          Getting things ready
        </p>
      </div>
    </div>
  );
}
