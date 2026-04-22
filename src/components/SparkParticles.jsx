import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const SparkParticles = () => {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    // Generate sparks with random properties only on the client side
    const isMobile = window.innerWidth < 853;
    const generatedSparks = Array.from({ length: isMobile ? 20 : 60 }).map((_, i) => {
      const size = Math.random() * 3 + 1; // 1px to 4px
      return {
        id: i,
        x: Math.random() * 100, // random start X (vh/vw) 
        y: 110, // Start slightly below screen
        size: size,
        duration: Math.random() * 8 + 6, // 6s to 14s
        delay: Math.random() * 5,
        targetY: -10, // Go slightly above screen
        targetXOffset: (Math.random() - 0.5) * 30, // Drift left or right
        maxOpacity: Math.random() * 0.6 + 0.2,
      };
    });
    setSparks(generatedSparks);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full"
          style={{
            left: `${spark.x}vw`,
            bottom: `-10vh`, // Start below
            width: `${spark.size}px`,
            height: `${spark.size}px`,
            backgroundColor: "#ff3333",
            filter: window.innerWidth < 853 ? "none" : "blur(1px)",
            boxShadow: window.innerWidth < 853 ? "none" : `0 0 ${spark.size * 3}px ${spark.size}px rgba(255, 0, 0, 0.6)`,
          }}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{
            y: [0, `-${Math.random() * 30 + 90}vh`],
            x: [0, `${spark.targetXOffset}vw`],
            opacity: [0, spark.maxOpacity, spark.maxOpacity, 0],
          }}
          transition={{
            duration: spark.duration,
            repeat: Infinity,
            delay: spark.delay,
            ease: "linear",
            times: [0, 0.2, 0.8, 1] // Fade in early, fade out late
          }}
        />
      ))}
    </div>
  );
};

export default SparkParticles;
