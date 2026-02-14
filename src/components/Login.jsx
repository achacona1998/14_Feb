import { useState } from "react";
import { motion } from "framer-motion";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-gray-900 via-purple-900 to-black p-4 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="z-10 w-full max-w-md">
        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden group">
          {/* Shine effect */}
          <div className="absolute inset-0 bg-linear-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8 sm:mb-10">
            <h1
              className="text-4xl sm:text-5xl text-white mb-2"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Bienvenida
            </h1>
            <p
              className="text-pink-200/80 font-light tracking-widest text-xs sm:text-sm uppercase"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Una experiencia especial para ti
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-8 relative z-20">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-xs font-medium text-pink-200/60 uppercase tracking-widest ml-1"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                ¿Cómo te llamas?
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 sm:py-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent transition-all duration-300 text-base sm:text-lg text-center"
                  placeholder="Escribe tu nombre..."
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  autoComplete="off"
                  autoFocus
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={!name.trim()}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)",
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-linear-to-r from-pink-600 via-rose-500 to-purple-600 text-white py-3 sm:py-4 rounded-xl font-medium tracking-wide shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 relative overflow-hidden"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="relative z-10">Comenzar Experiencia</span>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
