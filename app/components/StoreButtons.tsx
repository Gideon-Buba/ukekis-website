import { STORE_LINKS } from "../lib/site";

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.93 1.16 9.2.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.03-1.13 2.79-2.25.88-1.29 1.24-2.53 1.26-2.6-.03-.01-2.42-.93-2.46-3.7zM14.1 5.86c.64-.78 1.07-1.85.95-2.93-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.28z" />
    </svg>
  );
}

function PlayLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      <path fill="#34A853" d="M3.6 2.3 13.5 12l-9.9 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" />
      <path fill="#FBBC04" d="m17 8.6-3.5 3.4 3.5 3.4 3.9-2.2c.9-.5.9-1.9 0-2.4L17 8.6z" />
      <path fill="#4285F4" d="M3.6 2.3c.3-.2.8-.2 1.2 0L17 8.6 13.5 12 3.6 2.3z" />
      <path fill="#EA4335" d="M13.5 12 17 15.4 4.8 21.7c-.4.2-.9.2-1.2 0l9.9-9.7z" />
    </svg>
  );
}

function StoreButton({
  href,
  logo,
  store,
  dark,
}: {
  href: string | null;
  logo: React.ReactNode;
  store: string;
  dark: boolean;
}) {
  const base = `inline-flex min-w-[170px] items-center gap-3 rounded-xl px-4 py-2.5 text-left transition ${
    dark
      ? "bg-ink text-white hover:bg-black"
      : "bg-white text-ink ring-1 ring-black/10 hover:ring-black/20"
  }`;
  const label = (
    <>
      {logo}
      <span className="leading-tight">
        <span className="block text-[10px] uppercase tracking-wide opacity-70">
          {href ? "Get it on" : "Coming soon to"}
        </span>
        <span className="block text-[15px] font-semibold">{store}</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span className={`${base} cursor-default opacity-90`} aria-disabled>
        {label}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
      {label}
    </a>
  );
}

export default function StoreButtons({ dark = true }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <StoreButton href={STORE_LINKS.appStore} logo={<AppleLogo />} store="App Store" dark={dark} />
      <StoreButton href={STORE_LINKS.googlePlay} logo={<PlayLogo />} store="Google Play" dark={dark} />
    </div>
  );
}
