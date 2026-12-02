import HeroCarousel from "../home/hero";
import { homeSlides } from "@/app/data/data";
import ServicesSection from "./services";
import TrustSection from "./trust";
import AboutSections from "./about";

export default function Home() {
    return (
        <main className="min-h-screen">

            <HeroCarousel
                slides={homeSlides}
                autoPlay={true}
                interval={6000}
                height="min-h-[620px]"
            />
            <AboutSections />
            <ServicesSection />
            <TrustSection />


        </main>
    );
}
