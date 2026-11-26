"use client";

import { motion } from "framer-motion";
import {
  CalendarClock,
  Heart,
  PackageSearch,
  Search,
  ShoppingBag,
  Store,
} from "lucide-react";
import PhoneFrame from "./PhoneFrame";
import { SCREENS, type Screen } from "../lib/site";

const FEATURES: {
  icon: typeof Search;
  title: string;
  body: string;
  screen: Screen;
}[] = [
  {
    icon: Search,
    title: "Find it fast",
    body: "Search or browse by category, then filter by price, rating and delivery time.",
    screen: SCREENS.search,
  },
  {
    icon: CalendarClock,
    title: "Book in seconds",
    body: "See open time slots that fit the business's hours and book the one that suits you.",
    screen: SCREENS.book,
  },
  {
    icon: ShoppingBag,
    title: "Shop and check out",
    body: "Add products from local shops to your cart and pay in one go.",
    screen: SCREENS.cart,
  },
  {
    icon: PackageSearch,
    title: "Track every order",
    body: "Know exactly where your order is, from confirmed to delivered.",
    screen: SCREENS.order,
  },
  {
    icon: Heart,
    title: "Save your favourites",
    body: "Keep the businesses and products you love one tap away.",
    screen: SCREENS.favourites,
  },
  {
    icon: Store,
    title: "All your bookings",
    body: "Upcoming and past bookings in one list, with their status at a glance.",
    screen: SCREENS.bookings,
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, n) => {
            const Icon = f.icon;
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (n % 3) * 0.08 }}
                className="group relative flex h-[460px] flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-black/5"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.body}</p>

                {/* Phone peeking out of the card; slides up on hover */}
                <div className="pointer-events-none absolute inset-x-0 -bottom-[330px] flex justify-center transition-transform duration-500 ease-out group-hover:-translate-y-10">
                  <PhoneFrame screen={f.screen} size="md" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
