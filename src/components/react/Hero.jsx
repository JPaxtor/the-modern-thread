import React from "react";
import { motion } from "framer-motion";

// Datos de contenido (los que definimos para la sección Hero)
const HERO_CONTENT = {
  slogan: "Descubre la historia en cada puntada.",
  highlight: "Moda Vintage Curada.",
  cta: "Explorar Colección",
};

// Variantes de animación para Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden"
    >
      {/* Fondo (Placeholder para Imagen Vintage) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{
          // Reemplazar con una imagen de alta calidad que encaje con el concepto vintage/claro
          backgroundImage: "url(/img/vintage-placeholder.jpg)",
          backgroundColor: "#B5A599", // Color de Acento 1 como fallback
          backgroundBlendMode: "multiply", // Esto oscurece ligeramente la imagen
        }}
      >
        {/*  */}
      </div>

      {/* Contenido principal animado */}
      <motion.div
        className="relative z-10 p-6 md:p-12 max-w-4xl bg-white/70 backdrop-blur-sm rounded-lg shadow-xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eslógan principal */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#333333] mb-4"
          variants={itemVariants}
        >
          {HERO_CONTENT.slogan}
        </motion.h2>

        {/* Destacado */}
        <motion.p
          className="text-xl sm:text-2xl md:text-3xl font-light text-[#A1887F] mb-8"
          variants={itemVariants}
        >
          {HERO_CONTENT.highlight}
        </motion.p>

        {/* Botón CTA (Acento 2: Terracota Suave) */}
        <motion.a
          href="#collection"
          className="inline-block px-10 py-3 text-lg font-semibold uppercase tracking-wider 
                       bg-[#A1887F] text-[#FDFBF8] rounded-full shadow-lg transition duration-300 
                       hover:bg-[#333333] hover:shadow-xl transform hover:scale-105"
          variants={itemVariants}
        >
          {HERO_CONTENT.cta}
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
