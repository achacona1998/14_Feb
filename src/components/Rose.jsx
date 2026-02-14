import { motion } from "framer-motion";

export default function Rose({ name }) {
  const outer = Array.from({ length: 12 }, (_, i) => i * 30);
  const middle = Array.from({ length: 8 }, (_, i) => i * 45);
  const inner = Array.from({ length: 4 }, (_, i) => i * 90);
  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-gray-900 via-purple-900 to-black p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="z-10 w-full max-w-md md:max-w-xl">
        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-tr from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-88 md:h-88 mx-auto z-10">
            <motion.div
              initial={{ height: 260, rotate: 0 }}
              animate={{ height: 260, rotate: 0 }}
              transition={{ duration: 0 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 w-2 md:w-3 bg-linear-to-b from-green-600 to-green-700 rounded-full shadow-inner origin-top z-0"
            />
            <motion.div
              initial={{ scale: 0, rotate: -40, opacity: 0 }}
              animate={{ scale: 1, rotate: -25, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute top-[64%] sm:top-[62%] md:top-[60%] left-[calc(50%-3.5rem)] sm:left-[calc(50%-4rem)] md:left-[calc(50%-4rem)] w-24 h-12 bg-linear-to-r from-green-500 to-green-700 rounded-[50%] shadow-md border border-green-700/20 z-10"
              style={{ transformOrigin: "right center" }}
            />
            <motion.div
              initial={{ scale: 0, rotate: 40, opacity: 0 }}
              animate={{ scale: 1, rotate: 25, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="absolute top-[64%] sm:top-[62%] md:top-[60%] right-[calc(50%-3.5rem)] sm:right-[calc(50%-4rem)] md:right-[calc(50%-4rem)] w-24 h-12 bg-linear-to-r from-green-500 to-green-700 rounded-[50%] shadow-md border border-green-700/20 z-10"
              style={{ transformOrigin: "left center" }}
            />
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 0.7, opacity: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-rose-700 shadow-lg"
            />
            {outer.map((a, i) => (
              <motion.div
                key={`o-${a}`}
                initial={{ scale: 0.1, rotate: a - 10, y: 24, opacity: 1 }}
                animate={{ scale: 1, rotate: a, y: 0, opacity: 1 }}
                transition={{
                  delay: 0.5 + i * 0.08,
                  duration: 1.2,
                  type: "spring",
                  stiffness: 70,
                }}
                className="absolute left-1/2 bottom-1/2 -translate-x-1/2 w-20 h-28 sm:w-22 sm:h-30 md:w-24 md:h-32 bg-linear-to-t from-rose-700 to-rose-500 rounded-[50%] shadow-lg border border-rose-700/30"
                style={{ transformOrigin: "bottom center" }}
              />
            ))}
            {middle.map((a, i) => (
              <motion.div
                key={`m-${a}`}
                initial={{ scale: 0.1, rotate: a - 12, y: 18, opacity: 1 }}
                animate={{ scale: 0.9, rotate: a + 12, y: -4, opacity: 1 }}
                transition={{
                  delay: 0.8 + i * 0.1,
                  duration: 1.1,
                  type: "spring",
                  stiffness: 80,
                }}
                className="absolute left-1/2 bottom-1/2 -translate-x-1/2 w-18 h-24 sm:w-20 sm:h-26 md:w-22 md:h-28 bg-linear-to-t from-rose-600 to-rose-400 rounded-[50%] shadow-md border border-rose-600/20"
                style={{ transformOrigin: "bottom center" }}
              />
            ))}
            {inner.map((a, i) => (
              <motion.div
                key={`i-${a}`}
                initial={{ scale: 0.1, rotate: a - 14, y: 12, opacity: 1 }}
                animate={{ scale: 0.75, rotate: a + 18, y: -10, opacity: 1 }}
                transition={{
                  delay: 1.1 + i * 0.12,
                  duration: 1,
                  type: "spring",
                  stiffness: 90,
                }}
                className="absolute left-1/2 bottom-1/2 -translate-x-1/2 w-16 h-22 sm:w-18 sm:h-24 md:w-20 md:h-26 bg-linear-to-t from-rose-500 to-rose-300 rounded-[50%] shadow-sm border border-rose-500/20"
                style={{ transformOrigin: "bottom center" }}
              />
            ))}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 sm:px-6 sm:py-3 rounded-full shadow-xl border border-pink-200 z-20">
              <h1
                className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-pink-600 to-rose-600 p-2 "
                style={{ fontFamily: "'Great Vibes', cursive" }}>
                {name}
              </h1>
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.8 }}
            className="relative mt-6 text-center text-pink-200 uppercase text-2xl sm:text-3xl font-semibold z-20 mx-auto px-5 py-2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-gray-900 via-purple-900 to-black backdrop-blur-sm shadow-xl border border-pink-200"
            style={{
              fontFamily: '"Segoe UI", Arial, Helvetica, sans-serif',
              textShadow: "0 0 6px rgba(236, 72, 153, 0.45)",
            }}>
            Feliz San Valentín
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
