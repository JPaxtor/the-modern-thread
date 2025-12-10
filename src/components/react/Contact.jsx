import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const CONTACT_INFO = {
  address: "Colonia la floresta zona 9 quetzaltenango, Guatemala",
  email: "juanmanupxt321@gmail.com",
  phone: "+502 55446688",
};

const Contact = () => {
  // Estado para manejar el envío del formulario (simulado)
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica de envío simulada
    console.log("Formulario de contacto enviado (simulado)");
    setIsSubmitted(true);

    // Resetear el estado de envío después de unos segundos
    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  // Variantes de animación para el contenedor
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contacto"
      className="py-16 md:py-24 bg-[#FDFBF8]" // Fondo Blanco Crema Suave
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#333333] mb-4">
            ¿Tienes Preguntas? Contáctanos
          </h2>
          <p className="text-xl text-[#B5A599] max-w-3xl mx-auto">
            Estamos listos para ayudarte a encontrar esa pieza perfecta o
            responder cualquier consulta sobre nuestra curación vintage.
          </p>
        </motion.div>

        {/* Diseño de 2 Columnas para Contenido y Formulario */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 bg-white p-8 md:p-12 rounded-xl shadow-xl border border-[#B5A599]/30">
          {/* Columna de Información */}
          <div className="space-y-8 mb-10 lg:mb-0">
            <h3 className="text-2xl font-semibold text-[#A1887F] border-b pb-2 border-[#B5A599]/50">
              Información de la Boutique
            </h3>

            <div className="flex items-start space-x-4">
              <FiMapPin className="w-6 h-6 text-[#A1887F] mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Dirección</h4>
                <p className="text-gray-600">{CONTACT_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <FiMail className="w-6 h-6 text-[#A1887F] mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Email</h4>
                <p className="text-gray-600">{CONTACT_INFO.email}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <FiPhone className="w-6 h-6 text-[#A1887F] mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Teléfono</h4>
                <p className="text-gray-600">{CONTACT_INFO.phone}</p>
              </div>
            </div>

            {/* Opcional: Redes Sociales */}
            <div className="pt-4 border-t border-[#B5A599]/50">
              <h4 className="font-bold mb-2">Síguenos</h4>
              {/* Aquí irían los iconos de redes sociales (ej. FiInstagram, FiFacebook) */}
              <p className="text-gray-500">@TheModernThread</p>
            </div>
          </div>

          {/* Columna de Formulario */}
          <div>
            <h3 className="text-2xl font-semibold text-[#333333] border-b pb-2 border-[#B5A599]/50 mb-6">
              Envíanos un Mensaje
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-8 bg-[#A1887F]/10 text-center rounded-lg border border-[#A1887F]"
              >
                <p className="text-xl font-semibold text-[#333333]">
                  ¡Gracias por tu mensaje!
                </p>
                <p className="text-gray-600">Te responderemos a la brevedad.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-[#A1887F] focus:border-[#A1887F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-[#A1887F] focus:border-[#A1887F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-[#A1887F] focus:border-[#A1887F]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-semibold text-[#FDFBF8] bg-[#A1887F] hover:bg-[#333333] transition duration-300"
                >
                  Enviar Mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
