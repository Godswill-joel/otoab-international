
import HeroBanner from "@/app/pages/banner";

export default function AboutPage() {
  return (
    <main>
      <HeroBanner
        // eyebrow="Who We Are"
        title="About OTAOB International"
        description="Discover our company, our values and our commitment to delivering quality solutions."
        image="https://res.cloudinary.com/dzhpdvoqd/image/upload/v1795602867/construction_bbhdgj.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
        height="580px"
      />

      {/* Rest of your About page */}
    </main>
  );
}
