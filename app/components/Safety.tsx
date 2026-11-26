"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Flag, Headphones, LockKeyhole } from "lucide-react";
import PhoneFrame from "./PhoneFrame";
import { SCREENS, SUPPORT_EMAIL } from "../lib/site";

const POINTS = [
  {
    icon: LockKeyhole,
    title: "Your money is protected",
    body: "Payments go through Paystack and are held by Ukekis. The business is only paid once your order is delivered.",
  },
  {
    icon: BadgeCheck,
    title: "Reviews you can trust",
    body: "Only customers who completed a booking or received an order can leave a review.",
  },
  {
    icon: Flag,
    title: "Report and block",
    body: "Tap ⋮ on any listing or review to report it or block someone. We review every report within 24 hours.",
  },
  {
    icon: Headphones,
    title: "Real people to help",
    body: `Something not right? Email ${SUPPORT_EMAIL} or call us and we'll sort it out.`,
  },
];

export default function Safety() {
  return (
    <section id="safety" className="relative overflow-hidden bg-brand-900 py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
            Trust & safety
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Built so you can buy with confidence
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {POINTS.map((p, n) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: n * 0.08 }}
                  className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
                >
                  <Icon className="text-brand-200" size={24} />
                  <h3 className="mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{p.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <PhoneFrame screen={SCREENS.report} size="lg" />
        </motion.div>
      </div>
    </section>
  );
}
