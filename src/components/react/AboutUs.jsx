import React from "react";
import { motion } from "framer-motion";

// Datos de Contenido
const ABOUT_CONTENT = {
  title: "Nuestra Historia",
  subtitle: "Curamos el pasado, definimos tu futuro.",
  paragraph1:
    "The Modern Thread nació de una pasión por la moda con alma. No somos solo una tienda; somos coleccionistas dedicados a encontrar piezas vintage únicas que cuentan una historia.",
  paragraph2:
    "Creemos firmemente en el ciclo de la moda consciente. Seleccionamos cuidadosamente cada prenda, garantizando su calidad e historia, para que tu estilo sea tan único como tu huella en el mundo.",
  ctaText: "Descubre el Manifiesto",
};

// Variantes de animación
const fadeIn = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.3 },
  },
};

const AboutUs = () => {
  return (
    <section
      id="quienes-somos"
      className="py-16 md:py-24 bg-[#FDFBF8]" // Fondo Blanco Crema Suave
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Diseño de 2 columnas invertido en móvil */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          {/* Columna de Texto (Animada) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            className="mb-10 lg:mb-0"
          >
            <h2 className="text-sm uppercase font-semibold tracking-widest text-[#B5A599] mb-2">
              {ABOUT_CONTENT.title}
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#333333] mb-6">
              {ABOUT_CONTENT.subtitle}
            </h3>

            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              {ABOUT_CONTENT.paragraph1}
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              {ABOUT_CONTENT.paragraph2}
            </p>

            {/* Botón CTA (Color de Acento 2: Terracota Suave) */}
            <a
              href="#manifesto"
              className="inline-block px-8 py-3 text-base font-semibold uppercase tracking-wider 
                         bg-[#A1887F] text-[#FDFBF8] rounded-full shadow-md transition duration-300 
                         hover:bg-[#333333]"
            >
              {ABOUT_CONTENT.ctaText}
            </a>
          </motion.div>

          {/* Columna de Imagen (Animada) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={scaleIn}
          >
            {/* Placeholder de imagen: Estilo de moda vintage */}
            <div className="relative overflow-hidden rounded-xl shadow-2xl h-96 lg:h-[500px]">
              <img
                src="/images/imgs-the-modern-thread/aboutUs.png"
                alt="Una persona seleccionando ropa vintage"
                className="w-full h-full object-cover"
              />
              {/* Overlay suave para un efecto vintage */}
              <div className="absolute inset-0 bg-[#A1887F]/10 mix-blend-multiply"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
