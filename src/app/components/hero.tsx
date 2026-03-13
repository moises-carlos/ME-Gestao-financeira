import { ContactForm } from "./contact-form";
import heroImage from "../../imagens/M&E-Site2.png";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen px-6 overflow-hidden flex items-center">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-secondary/45 to-transparent"></div>
      <div className="w-full max-w-7xl mx-auto pt-16">
        <div className="relative grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:col-start-1">
            <div className="max-w-md">
              <ContactForm />
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>
      <a
        href="#servicos"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/90 hover:text-white transition-colors"
        aria-label="Rolar para serviços"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </a>
    </section>
  );
}
