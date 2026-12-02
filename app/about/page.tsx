import HeroBanner from "@/app/pages/banner";
import AboutSection from "./vision ";




export default function AboutPage() {
  return (
    <main>
      <HeroBanner
        // eyebrow="Who We Are"
        title="About OTAOB International"
        description="Discover our company, our values and our commitment to delivering quality solutions."
        image="https://res.cloudinary.com/dzhpdvoqd/image/upload/v1796117045/hse-otaob_hbaovz.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
        height="580px"
      />
      <AboutSection />
    </main>
  );
}
