import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Safety from "./components/Safety";
import ForBusiness from "./components/ForBusiness";
import Faq from "./components/Faq";
import Download from "./components/Download";
import { ScreensProvider } from "./components/PhoneFrame";
import { availableScreens } from "./lib/available-screens";

export default function Home() {
  return (
    <ScreensProvider available={availableScreens()}>
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Safety />
        <ForBusiness />
        <Faq />
        <Download />
      </main>
    </ScreensProvider>
  );
}
