
import ContactPage from "@/app/contact/contactSection";
import HeroBanner from "../pages/banner";

export default function Page() {
    return (
        <>
            <HeroBanner
                // eyebrow="Who We Are"
                title="About OTAOB International"
                description="Discover our company, our values and our commitment to delivering quality solutions."
                image="https://res.cloudinary.com/dzhpdvoqd/image/upload/v1796117045/hse-otaob_hbaovz.jpg"
                buttonText="Contact Us"
                buttonLink="/contact"
                height="580px"
            />
            <ContactPage
                address="37 Chief Natufe Street, Bode Thomas – Babs Animashaun Road, Surulere, Lagos, Nigeria."
                email="info@otaobinternational.com"
                phone="+2347031606185"
            />
        </>

    );
}
