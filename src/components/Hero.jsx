import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center text-white h-[80vh]">
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl font-bold mb-4 space-mono-bold-italic"
        >
          Rudra Shekhawat
        </motion.h1>
      </div>
      
      <div className="overflow-hidden">
        <motion.p
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-lg text-gray-300"
        >
          
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;