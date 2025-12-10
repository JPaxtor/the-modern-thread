import React from "react";
import { motion } from "framer-motion";

// Datos de Productos de Prueba
const PRODUCTS = [
  {
    name: "Vestido Floral '70s",
    price: "Q350",
    img: "/images/imgs-the-modern-thread/vestido-70s.jpg",
  },
  {
    name: "Chaqueta de Cuero Oversize",
    price: "Q400",
    img: "/images/imgs-the-modern-thread/chaqueta-de-cuero-oversize.jpg",
  },
  {
    name: "Falda Midi Seda",
    price: "Q300",
    img: "/images/imgs-the-modern-thread/falda-midi-seda.jpg",
  },
  {
    name: "Bolso Vintage Italiano",
    price: "Q550",
    img: "/images/imgs-the-modern-thread/bolso-vintage-italiano.jpg",
  },
];

// Variantes de animación para la lista y los ítems
const listVariants = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 70,
    },
  },
};

const ProductGrid = () => {
  return (
    <section id="collection" className="py-16 md:py-24 bg-[#FDFBF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Título y Subtítulo */}
        <h2 className="text-4xl font-serif font-bold text-[#333333] mb-4">
          Nuestras Piezas Más Deseadas
        </h2>
        <p className="text-xl text-[#B5A599] mb-12 max-w-2xl mx-auto">
          Un adelanto de nuestra colección curada. Descubre tu próximo tesoro.
        </p>

        {/* Grid de Productos Animado */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={listVariants}
        >
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer text-left overflow-hidden"
              variants={itemVariants}
            >
              {/* Imagen del Producto */}
              <div className="relative overflow-hidden rounded-xl aspect-square mb-3 shadow-lg">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
                {/* Botón rápido de compra (ejemplo) */}
                <div className="absolute inset-0 bg-[#A1887F]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                  <span className="bg-[#A1887F] text-white px-4 py-2 rounded-full font-semibold uppercase text-xs">
                    Ver Detalle
                  </span>
                </div>
              </div>

              {/* Info del Producto */}
              <h3 className="text-lg font-semibold text-[#333333] mt-2 group-hover:text-[#A1887F] transition">
                {product.name}
              </h3>
              <p className="text-lg font-bold text-[#A1887F]">
                {product.price}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA para ver más */}
        <a
          href="#collection-all"
          className="mt-12 inline-block px-8 py-3 text-base font-semibold uppercase tracking-wider 
                     bg-[#333333] text-[#FDFBF8] rounded-full shadow-md transition duration-300 
                     hover:bg-[#A1887F]"
        >
          Ver Colección Completa
        </a>
      </div>
    </section>
  );
};

export default ProductGrid;
