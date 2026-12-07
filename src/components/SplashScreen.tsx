import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="absolute inset-0 z-[100] bg-[#173F35] text-[#F7F3E9] flex flex-col items-center justify-center px-6 text-center select-none overflow-hidden"
    >
      <motion.img
        src="https://marksplacemoorea.com/images/marks_place_drone_1.jpg"
        alt="Mark's Place Moorea"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#173F35]/75 via-[#173F35]/70 to-[#173F35]/90" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#F7F3E9]/10 border border-[#F7F3E9]/20 flex items-center justify-center relative mb-4">
          <span className="font-serif text-3xl font-semibold text-[#F7F3E9]">
            M
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#D89B78] absolute top-2.5 right-2.5" />
        </div>

        <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#F7F3E9]">
          Mark&apos;s Place
        </h1>
        <p className="text-xs text-[#D9E8E2] flex items-center gap-1 mt-1.5">
          <MapPin className="w-3 h-3 text-[#D89B78]" />
          Moorea, French Polynesia
        </p>
      </motion.div>

      <div className="absolute bottom-10 w-24 h-1 rounded-full bg-white/15 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="w-full h-full bg-[#D89B78] rounded-full"
        />
      </div>
    </motion.div>
  );
}
