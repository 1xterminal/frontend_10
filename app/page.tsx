import NavbarComponent from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

export default function Home() {
  return (
    <main className="min-vh-100 d-flex flex-column">
      <NavbarComponent />
      <HeroSection />
      <WorkSection />
      <ServiceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
