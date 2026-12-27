import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "How to delete your Ukekis account, with or without the app, and what happens to your data.",
};

/**
 * Linked from the Google Play listing, so it must stay public and work
 * without the app. What is deleted and kept matches deleteMe in
 * ukekis-backend (src/user/me/user-me.service.ts). Keep the two in sync.
 */
const REQUEST_LINK = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  "Delete my account",
)}`;

export default function DeleteAccountPage() {
  return (
    <main className="bg-white px-5 py-16 sm:py-20">
      <article className="mx-auto max-w-3xl leading-relaxed text-ink/80">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-semibold text-brand">
            Delete your Ukekis account
          </h1>
          <p className="mt-3">
            You can delete your account in the app, or ask us to do it by email.
          </p>
        </header>

        <Section title="In the app">
          <ol className="list-decimal space-y-1 pl-6">
            <li>Open Ukekis and go to Profile.</li>
            <li>Tap Account.</li>
            <li>Tap Delete account and confirm.</li>
          </ol>
        </Section>

        <Section title="Without the app">
          <p>
            Email{" "}
            <a className="text-brand underline" href={REQUEST_LINK}>
              {SUPPORT_EMAIL}
            </a>{" "}
            with the subject &quot;Delete my account&quot;. Send it from the
            email address you signed up with, so we know the account is yours.
          </p>
          <a
            href={REQUEST_LINK}
            className="inline-flex rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-900"
          >
            Email a deletion request
          </a>
        </Section>

        <Section title="Before we can delete it">
          <ul className="list-disc space-y-1 pl-6">
            <li>Your orders and upcoming bookings must be finished.</li>
            <li>Any payment we are holding must be released or refunded.</li>
            <li>
              If you sell on Ukekis, remove your products and services first.
            </li>
          </ul>
        </Section>

        <Section title="What we delete">
          <ul className="list-disc space-y-1 pl-6">
            <li>Your name, email address, phone number and profile photo</li>
            <li>Your favourites and notifications</li>
            <li>
              For businesses: your business name, bio, address, contact details
              and saved bank accounts
            </li>
          </ul>
          <p>This can&apos;t be undone.</p>
        </Section>

        <Section title="What we keep">
          <p>
            We keep records of past orders, payments, bookings and reviews,
            including delivery details, notes and messages. We need them for
            accounting, legal and fraud prevention purposes, and so the other
            person in an order or booking keeps their records.
          </p>
          <p>
            Read more in our{" "}
            <Link className="text-brand underline" href="/privacy">
              Privacy Policy
            </Link>
            .
          </p>
        </Section>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-semibold text-ink">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
