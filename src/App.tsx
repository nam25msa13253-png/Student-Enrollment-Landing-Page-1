import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Programs } from "./components/Programs";
import { Career } from "./components/Career";
import { RegistrationForm } from "./components/RegistrationForm";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Programs />
      <Career />
      <RegistrationForm />
      <Footer />
    </div>
  );
}
