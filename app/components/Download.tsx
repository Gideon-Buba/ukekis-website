import StoreButtons from "./StoreButtons";

export default function Download() {
  return (
    <section id="download" className="bg-white px-5 py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand px-8 py-14 text-center text-white sm:px-16">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-brand-900/40 blur-2xl" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Get Ukekis on your phone
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Now on the App Store, and coming soon to Google Play. Book, buy
            and sell with businesses near you.
          </p>
          <div className="mt-8 flex justify-center">
            <StoreButtons dark={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
