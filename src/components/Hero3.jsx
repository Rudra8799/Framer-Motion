import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Hero3 = () => {
  const images = ["6.gif", "7.gif", "8.gif", "10.gif"];

  const text =
    "A blog (a truncation of 'weblog')[1] is an informational website consisting of discrete, often informal diary-style text entries also known as posts.";

  return (
    <div className="container mx-auto bg-gray-950 py-16">
      {/* Top section */}
      <div className="flex flex-col md:flex-row p-10 text-white space-mono-bold-italic gap-x-10 items-center md:justify-between">
        {/* Text */}
        <MotionItem delay={0}>
          <div className="word-wrap text-lg max-w-lg">
            <h1 className="text-7xl mb-4">
              <LetterReveal text="Hello" delay={0} />
            </h1>
            <p className="mt-4">
              <LetterReveal text={text} delay={0.5} />
            </p>
          </div>
        </MotionItem>

        {/* Image */}
        <MotionItem delay={0.2}>
          <img src="9.gif" alt="" className="h-70 w-150 rounded-b-lg" />
        </MotionItem>
      </div>

      {/* Image grid */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((src, index) => (
          <ImageReveal key={index} src={src} index={index} />
        ))}
      </div>
    </div>
  );
};

// Letter by letter reveal component
const LetterReveal = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <span ref={ref} className="inline-block overflow-hidden">
      {text.split("").map((letter, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: delay + index * 0.03, ease: "linear" }}
          className="inline-block"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
};


// Motion wrapper for images or sections
const MotionItem = ({ children, delay = 0.3 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

// Scroll reveal images
const ImageReveal = ({ src, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="w-full h-48 overflow-hidden rounded-lg border-gray-700"
    >
      <img src={src} alt={`Image ${index + 1}`} className="w-full h-full object-cover" />
    </motion.div>
  );
};

export default Hero3;
