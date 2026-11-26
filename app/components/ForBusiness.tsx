"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import PhoneFrame from "./PhoneFrame";
import { SCREENS } from "../lib/site";

const PERKS = [
  "Free to set up: list products and services in minutes",
  "Customers book only the hours you choose",
  "Accept bookings and update orders from one dashboard",
  "Payouts to your bank account once orders are delivered",
  "Reviews from verified customers build your reputation",
];

export default function ForBusiness() {
  return (
    <section id="business" className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
        {/* Fanned-out vendor screens */}
        <div className="group relative order-2 flex h-[480px] items-center justify-center sm:h-[560px] lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 0 }}
            whileInView={{ opacity: 1, x: 0, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="absolute left-1/2 -translate-x-[95%] transition-transform duration-500 group-hover:-translate-x-[110%]"
          >
            <PhoneFrame screen={SCREENS.vListings} size="md" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: 0 }}
            whileInView={{ opacity: 1, x: 0, rotate: 8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute left-1/2 -translate-x-[5%] transition-transform duration-500 group-hover:translate-x-[10%]"
          >
            <PhoneFrame screen={SCREENS.vBookings} size="md" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <PhoneFrame screen={SCREENS.vDashboard} size="lg" />
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            For businesses
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Your business is a click away from more customers
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/65">
            Stylists, caterers, tailors, mechanics, event planners, gadget
            shops: if you sell it or do it, customers near you can find you,
            book you and pay you on Ukekis.
          </p>
          <ul className="mt-8 space-y-3">
            {PERKS.map((p) => (
              <li key={p} className="flex gap-3 text-ink/80">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                  <Check size={14} strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
