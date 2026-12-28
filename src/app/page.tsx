import Image from "next/image";
import Navbar from "../components/Navbar";
import SplashScreen from "../components/SplashScreen";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section
          className="relative min-h-screen overflow-hidden"
          id="home"
          aria-label="Hero"
        >
          <Image
            className="absolute bottom-0 right-0 max-h-[85vh] w-[clamp(13rem,38vw,var(--container-sm))] object-contain object-right-bottom max-sm:max-h-[72vh] max-sm:w-[min(82vw,var(--container-sm))]"
            src="/bug.kunal.image.svg"
            alt="Bug Kunal"
            width={864}
            height={836}
          />
        </section>
      </main>
      <SplashScreen />
    </>
  );
}
