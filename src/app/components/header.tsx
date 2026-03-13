import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-end">
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-white hover:text-accent transition-colors">
              Serviços
            </a>
            <a href="#sobre" className="text-white hover:text-accent transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-white hover:text-accent transition-colors">
              Contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#servicos" className="text-white hover:text-accent transition-colors">
              Serviços
            </a>
            <a href="#sobre" className="text-white hover:text-accent transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-white hover:text-accent transition-colors">
              Contato
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
