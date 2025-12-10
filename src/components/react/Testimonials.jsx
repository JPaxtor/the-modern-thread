import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa"; // Icono de cita

const TESTIMONIALS = [
  {
    quote:
      "La curación es impecable. Encontré una chaqueta de los '80 que parece nueva. ¡Mi nueva tienda de moda consciente favorita!",
    author: "Camila L.",
    city: "Guatemala",
  },
  {
    quote:
      "No solo es ropa, es historia. La atención al detalle en cada prenda es lo que distingue a The Modern Thread. Totalmente recomendable.",
    author: "Sophia.",
    city: "Quetzaltenango",
  },
  {
    quote:
      "Estilo vintage sin esfuerzo. Me encanta la forma en que combinan la sostenibilidad con las tendencias actuales. La calidad es increíble.",
    author: "Andrea P.",
    city: "Antigua",
  },
];

// Variantes de animación
const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-[#B5A599]/10" // Fondo de Acento 1 muy suave
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-serif font-bold text-[#333333] mb-4">
          Lo que Dicen Nuestros Clientes
        </h2>
        <p className="text-xl text-[#A1887F] mb-12 max-w-3xl mx-auto">
          La mejor validación de nuestro trabajo viene de nuestra comunidad.
        </p>

        {/* Grid de Testimonios */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.2 }}
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              className="p-8 bg-white rounded-xl shadow-lg border border-[#B5A599]/30 flex flex-col items-center text-center h-full"
              variants={itemVariants}
            >
              <FaQuoteLeft className="w-8 h-8 text-[#A1887F] mb-4" />
              <p className="italic text-gray-700 mb-6 flex-grow">
                "{testimonial.quote}"
              </p>
              <div className="mt-auto">
                {" "}
                {/* Asegura que el autor quede abajo */}
                <p className="font-semibold text-[#333333]">
                  {testimonial.author}
                </p>
                <p className="text-sm text-[#A1887F]">{testimonial.city}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
