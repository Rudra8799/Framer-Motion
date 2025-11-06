import React from "react";
import { motion } from "framer-motion";

// The text to be animated
const text = "FUCK-YOU";
// Split the text into an array of characters
const chars = text.split("");

// Define variants for the container (h1)
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Typing speed
    },
  },
};

// Define variants for each character (span)
const charVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

const Hero2 = () => {
  return (
    <section
      // These classes handle all the centering
      className="flex flex-col items-center justify-center text-center text-white h-screen"
    >
      <motion.h1
        className="font-extrabold text-[clamp(8rem,20vw,25rem)] text-white leading-none space-mono"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {chars.map((char, index) => (
          <motion.span key={`${char}-${index}`} variants={charVariants}>
            {char}
          </motion.span>
        ))}
        {/* Blinking cursor and its <span> have been removed */}
      </motion.h1>
      <p className="text-lg text-gray-300 mt-4">Lol</p>

      {/* The <style> block is no longer needed since the cursor is gone */}
    </section>
  );
};

export default Hero2;