import React from "react";
import { motion } from "framer-motion";
// --- CORRECTED IMPORTS ---
import { GiClothes, GiRecycle, GiHeartOrgan } from "react-icons/gi";
// Import the 'FaTruck' icon from the Font Awesome set (needs a separate import)
import { FaTruck } from "react-icons/fa";

// Datos de las Características/Servicios
const FEATURES_DATA = [
  {
    icon: GiClothes,
    title: "Selección Única",
    description:
      "Cada pieza es seleccionada a mano y curada por expertos. Garantizamos exclusividad en tu armario.",
  },
  {
    icon: GiRecycle,
    title: "Moda Consciente",
    description:
      "Promovemos la sostenibilidad a través de prendas de segunda vida, reduciendo el impacto ambiental.",
  },
  {
    // --- ICON CHANGE HERE ---
    icon: FaTruck, // <-- Use the newly imported FaTruck
    title: "Envío Rápido y Seguro",
    description:
      "Procesamiento rápido de pedidos y envío confiable para que disfrutes tu estilo sin demoras.",
  },
  {
    icon: GiHeartOrgan,
    title: "Atención Personalizada",
    description:
      "Nuestro equipo está listo para ayudarte con tallas, *styling* y cualquier consulta que tengas.",
  },
];
// Variantes de animación para la lista (para un efecto de aparición en cascada)
const listVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1, // Retraso entre cada item
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const Features = () => {
  return (
    <section id="servicios" className="py-16 md:py-24 bg-[#FDFBF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Título de la Sección */}
        <h2 className="text-4xl font-serif font-bold text-[#333333] mb-4">
          Nuestra Promesa y Servicios
        </h2>
        <p className="text-xl text-[#B5A599] mb-12 max-w-2xl mx-auto">
          Valores clave que definen la experiencia The Modern Thread.
        </p>

        {/* Grid de Características */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible" // Se activa cuando el usuario llega a la sección
          viewport={{ once: true, amount: 0.2 }} // Solo se activa una vez
          variants={listVariants}
        >
          {FEATURES_DATA.map((feature, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-xl shadow-lg border border-[#B5A599]/30 transition duration-300 hover:shadow-xl hover:bg-[#B5A599]/10"
              variants={itemVariants}
            >
              <feature.icon className="w-10 h-10 mx-auto text-[#A1887F] mb-4" />
              <h3 className="text-xl font-semibold text-[#333333] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
