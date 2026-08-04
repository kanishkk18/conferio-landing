import { useRef, useState, useEffect } from 'react';
import PromoCard from '@/components/Promocard';
import Testimonials from '@/components/testimonials';
import { Keyboard } from '@/components/keyboard';
import ShaderHero from '@/components/animated-shader-hero';
import ScrollExpansion from '@/components/scroll-expension';
import { LaserFlow } from '@/components/LaserFlow';
import Preloader from './components/preloader';
import PhoneSection from './components/phone';
import { ImageSplit } from "../../../packages/ui/src/components/image-split"
import { useTheme } from "@/components/theme-provider"
import newImg from "./assets/conferio-cal.png"
import ConferioCenterLogo from "./assets/conferio-center-logo.png"
import FeyCards from './components/fey-cards';
// import PhoneMockup from './components/PhoneMockup';
import { Bolt } from '@/components/bolt';
import SchedulingSection from './components/schedulingsection';
import { GlowingEffectDemo } from './components/GlowingEffectDemo';
import { HeroGrid } from './components/landing/hero-grid';
import { BrainSection } from './components/landing/brain-section';
import { Solutions } from './components/landing/solutions';

const App = () => {
  const { theme } = useTheme()
  const [borderOpacity, setBorderOpacity] = useState(0.3)
  const [borderColor, setBorderColor] = useState("#FFFFFF")
  const [imageSrc, setImageSrc] = useState(newImg)

  useEffect(() => {
    setBorderColor(theme === "dark" ? "#FFFFFF" : "#000000")
    setBorderOpacity(theme === "dark" ? 0.2 : 0.1)
    setImageSrc(
      theme === "dark" ? newImg : newImg
    )
  }, [theme])
  const revealImgRef = useRef(null);
  return (
    <>
      {/* <Preloader/> */}
      <div className=" bg-black h-auto">
        <Bolt />
        <div className="w-full min-h-screen relative bg-black " >
          <div
            className='w-screen h-screen relative z-[9999]'
            style={{
              height: '1100px',
              overflow: 'hidden',
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const el = revealImgRef.current;
              if (el) {
                el.style.setProperty('--mx', `${x}px`);
                el.style.setProperty('--my', `${y + rect.height * 0.5}px`);
              }
            }}
            onMouseLeave={() => {
              const el = revealImgRef.current;
              if (el) {
                el.style.setProperty('--mx', '-9999px');
                el.style.setProperty('--my', '-9999px');
              }
            }}
          >
            <div className='rotate-180 w-screen h-screen absolute top-0 left-0 z-[9999]'>
              <LaserFlow
                color="#ffd179"
                wispDensity={1}
                flowSpeed={0.45}
                verticalSizing={2}
                horizontalSizing={0.5}
                fogIntensity={0.45}
                fogScale={0.3}
                wispSpeed={15}
                wispIntensity={5}
                flowStrength={0.2}
                decay={2.2}
                horizontalBeamOffset={-0.08}
                verticalBeamOffset={-0.50}
              />
            </div>

            <div className='overflow-hidden' style={{
              position: 'absolute',
              top: '55%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '76%',
              height: '60%',
              backgroundColor: '#111',
              borderRadius: '20px',
              border: '1px solid #222222',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
              zIndex: 6
            }}>
              <iframe className='h-full w-full' src="https://www.youtube.com/embed/8N4uguh1k3I?si=BunAgtf9btayxHxQ&amp;start=2" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>

            <div
              ref={revealImgRef}
              className='h-[100vh]'
              style={{
                position: 'absolute',
                width: '100%',
                top: '-10%',
                zIndex: 5,
                mixBlendMode: 'lighten',
                opacity: 0.8,
                pointerEvents: 'none',
                '--mx': '-9999px',
                '--my': '-9999px',
                WebkitMaskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
                maskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat'
              }}
              horizontalSizing={0.5}
              verticalSizing={2}
              wispDensity={1}
              wispSpeed={15}
              wispIntensity={5}
              flowSpeed={0.35}
              flowStrength={0.25}
              fogIntensity={0.45}
              fogScale={0.3}
              fogFallSpeed={0.6}
              decay={1.1}
              falloffStart={1.2}
            >
              <ShaderHero />
            </div>

          </div>
        </div>
        <PhoneSection />
        <GlowingEffectDemo />

        <div className="flex h-screen w-full items-center justify-center py-10">
          <Keyboard enableSound />
        </div>

        <div className="relative mx-auto h-full max-h-[650px] w-full overflow-y-auto max-w-7xl px-20">
          <div className="absolute inset-x-0 top-0 flex h-[450px] items-center justify-center gap-2">
            <span className="font-gilroy text-foreground text-3xl">
              Scroll to reveal
            </span>
          </div>
          <div className="px-6 pt-[650px] h-11/12 pb-6 sm:px-8 sm:pb-8">
            <ImageSplit
              src={imageSrc}
              className="rounded"
              borderColor={borderColor}
              initialBorderOpacity={borderOpacity}
              sections={9}
            />
          </div>
        </div>
        <SchedulingSection />
        <FeyCards />
        <div className="">
        <HeroGrid />
        <BrainSection />
        <Solutions />
        </div>
        <div className="h-screen flex items-center justify-center w-full">
        <div className=" h-[60vh] rounded-full overflow-hidden mask-[linear-gradient(to_bottom,rgba(255,255,255,1),rgba(255,255,255,0))] mask-repeat-no-repeat mask-position-bottom mask-size-cover mask-box-image-slice 1" style={{ mask: 'linear-gradient(to_top,rgba(255,255,255,1),rgba(255,255,255,0))', maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'cover' }}>
          <img src={ConferioCenterLogo} className='h-full w-auto' alt="" />
        </div>
        </div>
        <Testimonials />
        <PromoCard />
        {/* <PhoneMockup/> */}
      </div>
    </>
  );
};

export default App;