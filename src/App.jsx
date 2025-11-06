import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Hero2 from "./components/Hero2";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero3 from "./components/Hero3";

const App = () => {
  const cont = useRef(null);

  // Track scroll progress
  const { scrollYProgress } = useScroll({
    target: cont,
    offset: ["start start", "end end"],
  });

  // Scale transformation based on scroll
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <>
      <div ref={cont} className="relative h-[200vh] container mx-auto">
        {/* Section 1 - Sticky */}
        <motion.div
          style={{
            scale: scaleBg, // 👈 add scaling animation
            backgroundImage: "url('/4.gif')",
          }}
          className="sticky top-0 h-screen bg-cover bg-center bg-no-repeat origin-center"
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-60"></div>

          {/* Navbar + Hero */}
          <div className="relative z-10">
            <Navbar />
            <Hero />
          </div>
        </motion.div>

        {/* Section 2 */}
        <div
          className="relative h-screen bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/3.gif')",
          }}
        >
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="relative z-10">
            <Hero2 />
          </div>
        </div>
        {/* section 3*/}
        <div
          className="relative h-screen bg-cover bg-center bg-no-repeat"
        // style={{
        //   backgroundImage: "url('/5.gif')",
        // }}
        >
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="relative z-10">
            <Hero3 />
          </div>
        </div>
        {/* section 4 */}
         <motion.div
          style={{
             // 👈 add scaling animation
            backgroundImage: "url('/2.gif')",
          }}
          className="sticky top-0 h-screen bg-cover bg-center bg-no-repeat origin-center"
        >
          {/* Overlay */}
          <div className="absolute inset-0  opacity-60"></div>

          {/* Navbar + Hero */}
          <div className="relative z-10">
            
            {/* <Hero3 /> */}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default App;
