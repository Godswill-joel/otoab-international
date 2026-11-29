import HeroBanner from "@/app/pages/banner";
import ServicesPage from "./offer";




export default function ServicePage() {
  return (
    <main>
      <HeroBanner
        // eyebrow="Who We Are"
        title="What we offer "
        description="Discover our company, our values and our commitment to delivering quality solutions."
        image="https://res.cloudinary.com/dzhpdvoqd/image/upload/v1795602867/construction_bbhdgj.jpg"
        buttonText="Contact Us"
        buttonLink="/contact"
        height="580px"
      />
     <ServicesPage />
    </main>
  );
}
