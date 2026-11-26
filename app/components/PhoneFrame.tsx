"use client";

import { createContext, useContext } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Screen } from "../lib/site";

/** Screenshot paths that exist in /public (checked on the server). */
const AvailableScreens = createContext<ReadonlySet<string>>(new Set());

export function ScreensProvider({
  available,
  children,
}: {
  available: string[];
  children: React.ReactNode;
}) {
  return (
    <AvailableScreens.Provider value={new Set(available)}>
      {children}
    </AvailableScreens.Provider>
  );
}

type Size = "sm" | "md" | "lg";

const widths: Record<Size, string> = {
  sm: "w-[150px] sm:w-[170px]",
  md: "w-[230px] sm:w-[250px]",
  lg: "w-[250px] sm:w-[290px]",
};

/**
 * A phone drawn in CSS around an app screenshot. Changing `screen`
 * cross-fades to the new one. Missing screenshots show a placeholder.
 */
export default function PhoneFrame({
  screen,
  size = "md",
  priority = false,
  className = "",
}: {
  screen: Screen;
  size?: Size;
  priority?: boolean;
  className?: string;
}) {
  const available = useContext(AvailableScreens);
  const hasImage = available.has(screen.src);
  const radius = size === "sm" ? "rounded-[1.6rem]" : "rounded-[2.4rem]";
  const innerRadius = size === "sm" ? "rounded-[1.25rem]" : "rounded-[1.9rem]";

  return (
    <div
      className={`relative ${widths[size]} ${radius} bg-ink p-[7px] shadow-[0_30px_60px_-20px_rgba(13,58,53,0.45)] ring-1 ring-black/10 ${className}`}
    >
      <div
        className={`relative aspect-[9/19.5] overflow-hidden ${innerRadius} bg-sand`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={screen.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            {hasImage ? (
              <Image
                src={screen.src}
                alt={`Ukekis app — ${screen.label}`}
                fill
                sizes="300px"
                priority={priority}
                className="object-cover object-top"
              />
            ) : (
              <Placeholder label={screen.label} />
            )}
          </motion.div>
        </AnimatePresence>
        {/* Camera notch */}
        <div className="pointer-events-none absolute left-1/2 top-2 h-[14px] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-col gap-3 bg-gradient-to-b from-brand-50 to-sand p-4 pt-10">
      <div className="h-3 w-1/2 rounded-full bg-brand-200" />
      <div className="h-24 rounded-xl bg-white/80" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-16 rounded-lg bg-white/80" />
        <div className="h-16 rounded-lg bg-white/80" />
      </div>
      <div className="h-3 w-2/3 rounded-full bg-brand-100" />
      <div className="h-3 w-1/2 rounded-full bg-brand-100" />
      <div className="mt-auto rounded-full bg-brand px-3 py-2 text-center text-[11px] font-medium text-white">
        {label}
      </div>
    </div>
  );
}
