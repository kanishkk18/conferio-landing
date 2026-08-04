"use client";

import { ArrowUpRight } from "lucide-react";
import Globe from "@workspace/ui/components/globe";

// function FooterGlobe() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     let phi = 0;
//     let width = 0;

//     const onResize = () => {
//       if (canvasRef.current) width = canvasRef.current.offsetWidth;
//     };
//     window.addEventListener("resize", onResize);
//     onResize();

//     const globe = createGlobe(canvasRef.current as HTMLCanvasElement, {
//       devicePixelRatio: 2,
//       width: width * 2,
//       height: width * 2,
//       phi: 0,
//       theta: 0.32,
//       dark: 1,
//       diffuse: 1.4,
//       mapSamples: 18000,
//       mapBrightness: 5.5,
//       baseColor: [0.35, 0.32, 0.38],
//       markerColor: [0.98, 0.55, 0.2],
//       glowColor: [0.9, 0.75, 0.95],
//       markers: [],
//       onRender: (state: Record<string, any>) => {
//         state.phi = phi;
//         phi += 0.0035;
//         state.width = width * 2;
//         state.height = width * 2;
//       },
//     });

//     return () => {
//       globe.destroy();
//       window.removeEventListener("resize", onResize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         width: 560,
//         height: 560,
//         maxWidth: "100%",
//         aspectRatio: 1,
//       }}
//       className="pointer-events-none select-none opacity-90"
//     />
//   );
// }

/* ------------------------------------------------------------------ */
/* Data                                                                 */
/* ------------------------------------------------------------------ */



const columns: { title: string; links: string[] }[] = [
  {
    title: "Navigation",
    links: ["Home", "About", "Integration", "Contact"],
  },
  {
    title: "Documentation",
    links: ["Blogs", "Changelog", "Privacy policy", "T and C"],
  },
  {
    title: "Other Pages",
    links: ["Coming Soon...", "404"],
  },
  {
    title: "Social Connect",
    links: ["Linkedin", "Instagram", "X/twitter", "Github"],
  },
];

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */

export default function ConferioFooter() {
  return (
    <footer className="relative w-full overflow-hidden bg-black text-white">
      {/* Ambient globe glow behind the logo row */}
    
    <div className="flex justify-between px-10 py-10 relative max-w-7xl mx-auto">
    <div className="w-md text-start">
      <h1 className="text-4xl font-semibold">Grow Globally with Our Platform</h1>
      <p className="mt-3">Seamlessly manage inventory, optimize operations, and scale your business worldwide.</p>
      <button className="bg-white text-black px-4 py-2 rounded-full mt-5">Get Started</button>
    </div>
      <div className="pointer-events-none absolute left-2/3 top-0 z-0 -translate-x-1/3 -translate-y-[50%]">
        <Globe/>
      </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-10 sm:px-10 lg:px-16">
        {/* Top bar: logo + nav + CTA */}

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pb-16 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 text-base font-semibold text-white">
                {col.title}
              </h3>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group inline-flex items-center gap-1.5 text-[15px] text-neutral-400 transition-colors hover:text-white"
                    >
                      {link}
                      <ArrowUpRight
                        size={15}
                        className="text-neutral-500 transition-colors group-hover:text-white"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright bar */}
        <div className="flex flex-col gap-3 border-t border-neutral-800 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>All copyrights reserved for @Conferio</p>
          <p>Designed &amp; built by the Conferio team</p>
        </div>
      </div>

      {/* Giant background wordmark */}
      <div className="relative z-10 select-none overflow-hidden leading-none">
        <img className="absolute inset-0 w-full h-full object-cover bg-center -z-10" src="https://framerusercontent.com/images/pSSINVOSMIf4PhqxNRckBByjw.webp" alt="" />
        <span
          className="block w-full mt-auto text-[19rem] pointer-events-none bg-linear-to-b from-black to-gray-300/80 bg-clip-text text-center leading-none font-medium whitespace-pre-wrap text-transparent dark:from-[#ffffff] dark:to-white"
          
        >
          Conferio
        </span>
      </div>
    </footer>
  );
}