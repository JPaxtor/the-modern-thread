import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi"; // Para el menú móvil

const Header = () => {
  // Estado para el menú móvil, aunque no lo implementaremos completamente ahora, preparamos la estructura
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nuestra Historia", href: "#quienes-somos" },
    { name: "Catalogo", href: "#collection" },
    { name: "Opiniones", href: "#testimonials" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FDFBF8] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Nombre de la Tienda */}
          <a
            href="/"
            className="text-2xl font-bold tracking-widest uppercase text-[#333333]"
          >
            The Modern Thread
          </a>

          {/* Menú de Navegación (Desktop) */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[#333333] hover:text-[#A1887F] transition duration-300 font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Botón de Menú Móvil */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#333333] hover:text-[#A1887F] p-2 rounded-md"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil (Desplegable) */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-[#333333] hover:bg-[#B5A599]/20"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
