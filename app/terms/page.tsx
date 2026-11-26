import type { Metadata } from "next";
import { SUPPORT_EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the Ukekis app and services.",
};

/**
 * Same wording as the in-app Terms page (ukekis-mobile
 * lib/features/legal/terms_page.dart). Keep the two in sync.
 * Draft: pending client review.
 */
const LAST_UPDATED = "23 November 2026";

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. About these terms",
    body: (
      <p>
        These Terms of Use (&quot;Terms&quot;) govern your use of the Ukekis app
        and services (&quot;Ukekis&quot;, &quot;we&quot;, &quot;us&quot;). By
        creating an account or using Ukekis you agree to these Terms. If you do
        not agree, do not use the app.
      </p>
    ),
  },
  {
    title: "2. What Ukekis is",
    body: (
      <p>
        Ukekis is a marketplace that connects customers with independent
        businesses (&quot;vendors&quot;) that sell products and offer services.
        Vendors are responsible for their listings, products and services.
        Ukekis is not the seller or provider, but we process payments and help
        resolve problems between customers and vendors.
      </p>
    ),
  },
  {
    title: "3. Your account",
    body: (
      <p>
        You must give accurate information when you sign up and keep your login
        details private. You are responsible for activity on your account. You
        must be at least 18 years old, or have the permission of a parent or
        guardian, to use Ukekis. You can delete your account at any time from
        Profile → Account.
      </p>
    ),
  },
  {
    title: "4. User content and conduct — zero tolerance",
    body: (
      <>
        <p>
          Users can post content that others see, such as listings, photos,
          descriptions and reviews. You are responsible for what you post.
        </p>
        <p>
          There is no tolerance on Ukekis for objectionable content or abusive
          users. You must not post or send anything that is:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>abusive, harassing, threatening, hateful or discriminatory</li>
          <li>sexually explicit, violent or otherwise offensive</li>
          <li>false, misleading, fraudulent or a scam</li>
          <li>impersonating another person or business</li>
          <li>spam, or advertising unrelated to your listing</li>
          <li>illegal, or infringing anyone else&apos;s rights</li>
        </ul>
        <p>
          We may remove any content that breaks these rules, and suspend or
          permanently remove any user who posts it, without notice.
        </p>
      </>
    ),
  },
  {
    title: "5. Reporting and blocking",
    body: (
      <>
        <p>
          You can report a listing, a review or a user by tapping the ⋮ menu
          next to it and choosing Report. We review reports within 24 hours and
          remove content or suspend users who break these Terms.
        </p>
        <p>
          You can also block a user from the same menu. When you block someone,
          neither of you will see the other&apos;s listings or reviews. Existing
          orders and bookings are not affected. You can unblock people in
          Profile → Account → Blocked users.
        </p>
        <p>
          You can also report a problem by emailing{" "}
          <a className="text-brand underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "6. Orders, bookings and payments",
    body: (
      <p>
        Prices are set by vendors. Payments are processed securely by our
        payment provider, Paystack; Ukekis does not store your card details. We
        may hold a payment until an order is delivered or a service is completed
        before releasing it to the vendor. Vendors may have their own
        cancellation policies, which are shown before you book.
      </p>
    ),
  },
  {
    title: "7. Vendors",
    body: (
      <p>
        If you sell on Ukekis, you must only list products and services you are
        able and allowed to provide, describe them accurately, honour orders and
        bookings you accept, and follow all laws that apply to your business.
      </p>
    ),
  },
  {
    title: "8. Ending your use of Ukekis",
    body: (
      <p>
        You can stop using Ukekis and delete your account at any time. We may
        suspend or close accounts that break these Terms or put other users at
        risk.
      </p>
    ),
  },
  {
    title: "9. Liability",
    body: (
      <p>
        Ukekis is provided &quot;as is&quot;. To the extent the law allows, we
        are not liable for the products, services or conduct of vendors or other
        users, or for indirect losses arising from your use of the app. Nothing
        in these Terms limits rights you have under consumer law.
      </p>
    ),
  },
  {
    title: "10. Changes to these terms",
    body: (
      <p>
        We may update these Terms from time to time. If we make important
        changes we will let you know in the app. Continuing to use Ukekis after
        a change means you accept the updated Terms.
      </p>
    ),
  },
  {
    title: "11. Contact us",
    body: (
      <p>
        Questions, complaints or reports:{" "}
        <a className="text-brand underline" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="bg-white px-5 py-16 sm:py-20">
      <article className="mx-auto max-w-3xl leading-relaxed text-ink/80">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-semibold text-brand">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-ink/50">Last updated: {LAST_UPDATED}</p>
        </header>
        {SECTIONS.map((s) => (
          <section key={s.title} className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-ink">{s.title}</h2>
            <div className="space-y-3">{s.body}</div>
          </section>
        ))}
      </article>
    </main>
  );
}
