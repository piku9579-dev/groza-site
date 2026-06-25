import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import Stats from "./components/Stats";
import Industries from "./components/Industries";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <Stats />
        <Industries />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
