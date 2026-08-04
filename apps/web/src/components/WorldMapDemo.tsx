// "use client";
// import WorldMap from "@/components/ui/world-map";
// import { motion } from "motion/react";
// import { useMemo } from "react";

// // Static coordinates array to prevent unnecessary re-renders
// const DEMO_DOTS = [
//   {
//     start: { lat: 64.2008, lng: -149.4937 }, // Alaska (Fairbanks)
//     end: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
//   },
//   {
//     start: { lat: 64.2008, lng: -149.4937 }, 
//     end: { lat: -15.7975, lng: -47.8919 }, // Brasília
//   },
//   {
//     start: { lat: -15.7975, lng: -47.8919 },
//     end: { lat: 38.7223, lng: -9.1393 }, // Lisbon
//   },
//   {
//     start: { lat: 51.5074, lng: -0.1278 }, // London
//     end: { lat: 28.6139, lng: 77.209 }, // New Delhi
//   },
//   {
//     start: { lat: 28.6139, lng: 77.209 },
//     end: { lat: 43.1332, lng: 131.9113 }, // Vladivostok
//   },
//   {
//     start: { lat: 28.6139, lng: 77.209 },
//     end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
//   },
// ];

// export function WorldMapDemo() {
//   // Memoize the dots array to prevent unnecessary re-renders
//   const optimizedDots = useMemo(() => DEMO_DOTS, []);

//   return (
//     <div className="h-full bg-black w-full relative overflow-hidden">
//       {/* Add will-change transform hint for better animation performance */}
//       <motion.div 
//         className="h-full w-full"
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: { opacity: 1 },
//           hidden: { opacity: 0 }
//         }}
//         transition={{ duration: 0.5 }}
//         style={{ willChange: 'transform, opacity' }}
//       >
//         <WorldMap
//           dots={optimizedDots}
//           lineColor="#0ea5e9"
//           animationDelay={0.1} // Reduced delay between animations
//           maxConcurrentAnimations={2} // Limit simultaneous animations
//         />
//       </motion.div>
      
//       {/* Add performance optimizations overlay */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/30 to-black/80" />
//       </div>
//     </div>
//   );
// }

// components/demo/world-map-demo.tsx
"use client";

import WorldMap from "@/components/world-map";
import { motion } from "framer-motion";
import { useMemo } from "react";

const DEMO_DOTS = [
  {
    start: { lat: 64.2008, lng: -149.4937 }, // Alaska (Fairbanks)
    end: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
  },
  {
    start: { lat: 64.2008, lng: -149.4937 }, 
    end: { lat: -15.7975, lng: -47.8919 }, // Brasília
  },
  {
    start: { lat: -15.7975, lng: -47.8919 },
    end: { lat: 38.7223, lng: -9.1393 }, // Lisbon
  },
  {
    start: { lat: 51.5074, lng: -0.1278 }, // London
    end: { lat: 28.6139, lng: 77.209 }, // New Delhi
  },
  {
    start: { lat: 28.6139, lng: 77.209 },
    end: { lat: 43.1332, lng: 131.9113 }, // Vladivostok
  },
  {
    start: { lat: 28.6139, lng: 77.209 },
    end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
  },
];


export function WorldMapDemo() {
  const optimizedDots = useMemo(() => DEMO_DOTS, []);

  return (
    <div className="h-full dark:bg-black !bg-black w-full relative overflow-hidden">
      <motion.div 
        className="h-full w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ willChange: 'transform, opacity' }}
      >
        <WorldMap
          dots={optimizedDots}
          lineColor="#0ea5e9"
          animationDelay={0.1}
          maxConcurrentAnimations={3}
        />
      </motion.div>
      
      {/* Performance optimized overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/30 to-black/80" />
      </div>

    </div>
  );
}