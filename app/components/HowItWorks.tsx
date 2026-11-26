"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PhoneFrame from "./PhoneFrame";
import { CUSTOMER_STEPS, VENDOR_STEPS } from "../lib/site";

const STEP_MS = 4500;
const TABS = [
  { id: "customer", label: "I'm a customer", steps: CUSTOMER_STEPS },
  { id: "vendor", label: "I run a business", steps: VENDOR_STEPS },
] as const;

type TabId = (typeof TABS)[number]["id"];

/**
 * Interactive walkthrough: pick a side, then step through the app. Steps
 * auto-advance (with a progress bar) until the visitor clicks one.
 */
export default function HowItWorks() {
  const [tab, setTab] = useState<TabId>("customer");
  const [step, setStep] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const reduceMotion = useReducedMotion();
  const playing = autoplay && !reduceMotion;

  const steps = TABS.find((t) => t.id === tab)!.steps;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, steps.length]);

  const chooseTab = (id: TabId) => {
    setTab(id);
    setStep(0);
    setAutoplay(true);
  };

  const chooseStep = (n: number) => {
    setStep(n);
    setAutoplay(false);
  };

  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            See the app in action
          </h2>
          <p className="mt-4 text-ink/60">
            Tap through the steps to see what Ukekis looks like on your phone.
          </p>
        </div>

        {/* Side switcher */}
        <div className="mt-10 flex justify-center">
          <div role="tablist" className="relative inline-flex rounded-full bg-sand p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => chooseTab(t.id)}
                className={`relative z-10 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.id ? "text-white" : "text-ink/70 hover:text-ink"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="how-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          {/* Steps */}
          <ol className="order-2 space-y-3 lg:order-1">
            {steps.map((s, n) => {
              const active = n === step;
              return (
                <li key={`${tab}-${s.title}`}>
                  <button
                    type="button"
                    onClick={() => chooseStep(n)}
                    aria-current={active ? "step" : undefined}
                    className={`group relative w-full overflow-hidden rounded-2xl p-5 text-left transition-colors ${
                      active ? "bg-brand-50" : "hover:bg-sand"
                    }`}
                  >
                    <div className="flex gap-4">
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors ${
                          active ? "bg-brand text-white" : "bg-sand text-ink/60 group-hover:bg-white"
                        }`}
                      >
                        {n + 1}
                      </span>
                      <span>
                        <span
                          className={`block text-lg font-semibold ${
                            active ? "text-ink" : "text-ink/70"
                          }`}
                        >
                          {s.title}
                        </span>
                        <motion.span
                          initial={false}
                          animate={{
                            height: active ? "auto" : 0,
                            opacity: active ? 1 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="block overflow-hidden text-sm leading-relaxed text-ink/65"
                        >
                          <span className="block pt-1.5">{s.body}</span>
                        </motion.span>
                      </span>
                    </div>
                    {active && playing && (
                      <motion.span
                        key={`${tab}-${n}-progress`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-brand"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Phone */}
          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 -z-10 translate-y-6 scale-110 rounded-full bg-brand-100/70 blur-3xl" />
              <PhoneFrame screen={steps[step].screen} size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
