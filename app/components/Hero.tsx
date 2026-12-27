"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Truck } from "lucide-react";
import PhoneFrame from "./PhoneFrame";
import StoreButtons from "./StoreButtons";
import { SCREENS } from "../lib/site";

/** The hero phone cycles through these, each with a matching pop-up card. */
const SLIDES = [
  {
    screen: SCREENS.home,
    icon: CalendarCheck,
    title: "Booking confirmed",
    sub: "Silk press · Sat 10:00",
  },
  {
    screen: SCREENS.checkout,
    icon: ShieldCheck,
    title: "Payment held safely",
    sub: "Released on delivery",
  },
  {
    screen: SCREENS.order,
    icon: Truck,
    title: "Order delivered",
    sub: "Tracked from shop to door",
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 3500);
    return () => clearInterval(t);
  }, [reduceMotion]);

  const slide = SLIDES[i];
  const Icon = slide.icon;

  return (
    <section className="relative -mt-16 overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-16">
      {/* Soft background shapes */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[#F9EDD3]/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand ring-1 ring-brand-100"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Now on iPhone, coming soon to Android
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Local businesses,
            <br />
            <span className="text-brand">one tap away.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70"
          >
            Book a stylist, a repair or an event planner. Buy from the shops
            you love. Pay safely and track every order, all in the Ukekis app.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8"
            id="download-hero"
          >
            <StoreButtons />
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60"
          >
            <li>✓ Free to join</li>
            <li>✓ Secure payments by Paystack</li>
            <li>✓ Reviews from real customers</li>
          </motion.ul>
        </div>

        <div className="relative mx-auto flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <PhoneFrame screen={slide.screen} size="lg" priority />
          </motion.div>

          {/* Pop-up card that changes with the screen */}
          <div className="absolute -left-2 top-16 sm:left-0 lg:-left-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-black/5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{slide.title}</span>
                  <span className="block text-xs text-ink/60">{slide.sub}</span>
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide dots */}
          <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-2 lg:left-auto lg:right-[110px] lg:translate-x-0">
            {SLIDES.map((s, n) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Show ${s.screen.label}`}
                onClick={() => setI(n)}
                className={`h-2 rounded-full transition-all ${
                  n === i ? "w-6 bg-brand" : "w-2 bg-brand-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
