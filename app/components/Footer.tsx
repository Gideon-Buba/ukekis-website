import Image from "next/image";
import Link from "next/link";
import {
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
} from "../lib/site";

export default function Footer() {
  return (
    <footer className="bg-brand-900 px-5 py-14 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/ukekis-wordmark-white.svg" alt="Ukekis" width={113} height={24} />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            Book services and shop from local businesses, all in one app.
          </p>
        </div>

        <FooterCol title="App">
          <FooterLink href="/#how-it-works">How it works</FooterLink>
          <FooterLink href="/#features">Features</FooterLink>
          <FooterLink href="/#safety">Trust &amp; safety</FooterLink>
          <FooterLink href="/#business">For businesses</FooterLink>
        </FooterCol>

        <FooterCol title="Support">
          <FooterLink href="/#faq">FAQ</FooterLink>
          <FooterLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</FooterLink>
          <FooterLink href={`tel:${SUPPORT_PHONE}`}>{SUPPORT_PHONE_DISPLAY}</FooterLink>
        </FooterCol>

        <FooterCol title="Legal">
          <FooterLink href="/terms">Terms &amp; Conditions</FooterLink>
          <FooterLink href="/privacy">Privacy Policy</FooterLink>
          <FooterLink href="/delete-account">Delete your account</FooterLink>
        </FooterCol>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/50">
        © {new Date().getFullYear()} Ukekis. All rights reserved.
      </p>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-white/65">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
