// // app/page.tsx
// "use client";

// import React, { useState } from "react";
// import { ChevronDown, ChevronRight, Globe, MapPin, Clock, Star } from "lucide-react";

// // ─── Navbar ─────────────────────────────────────────────
// function Navbar() {
//   const navLinks = [
//     { label: "Solutions", hasDropdown: true },
//     { label: "Enterprise", hasDropdown: false },
//     { label: "Cal.ai", hasDropdown: false },
//     { label: "Developer", hasDropdown: true },
//     { label: "Resources", hasDropdown: true },
//     { label: "Pricing", hasDropdown: false },
//   ];

//   return (
//     <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
//         {/* Logo */}
//         <div className="flex items-center gap-2">
//           <div className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//             Cal.com
//           </div>
//         </div>

//         {/* Desktop Nav */}
//         <div className="hidden items-center gap-8 md:flex">
//           {navLinks.map((link) => (
//             <button
//               key={link.label}
//               className="group flex items-center gap-1 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
//             >
//               {link.label}
//               {link.hasDropdown && (
//                 <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//               )}
//             </button>
//           ))}
//         </div>

//         {/* CTA */}
//         <button className="flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100">
//           Go to app
//           <ChevronRight className="h-4 w-4" />
//         </button>
//       </div>
//     </nav>
//   );
// }

// // ─── Google Icon ────────────────────────────────────────
// function GoogleIcon({ className }: { className?: string }) {
//   return (
//     <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.75 3.28-8.1z" fill="#4285F4" />
//       <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
//       <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
//       <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
//     </svg>
//   );
// }

// // ─── Calendar Mini ──────────────────────────────────────
// function MiniCalendar() {
//   const [selectedDate, setSelectedDate] = useState(7);
//   const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
//   const dates = [
//     { d: 1, hasDot: true, disabled: false },
//     { d: 2, hasDot: false, disabled: false },
//     { d: null, hasDot: false, disabled: true }, // 3
//     { d: null, hasDot: false, disabled: true }, // 4
//     { d: 5, hasDot: false, disabled: false },
//     { d: 6, hasDot: true, disabled: false },
//     { d: 7, hasDot: false, disabled: false },
//     { d: 8, hasDot: false, disabled: false },
//     { d: 9, hasDot: true, disabled: false },
//     { d: 12, hasDot: false, disabled: false },
//     { d: 13, hasDot: false, disabled: false },
//     { d: 14, hasDot: false, disabled: false },
//     { d: 15, hasDot: false, disabled: false },
//     { d: 16, hasDot: false, disabled: false },
//     { d: 19, hasDot: false, disabled: false },
//     { d: 20, hasDot: false, disabled: false },
//     { d: 21, hasDot: false, disabled: false },
//     { d: 22, hasDot: false, disabled: false },
//     { d: 23, hasDot: false, disabled: false },
//     { d: 26, hasDot: false, disabled: false },
//     { d: 27, hasDot: false, disabled: false },
//     { d: 28, hasDot: false, disabled: false },
//     { d: 29, hasDot: false, disabled: false },
//     { d: 30, hasDot: false, disabled: false },
//   ];

//   return (
//     <div className="w-full">
//       <div className="mb-3 flex items-center justify-between">
//         <span className="text-sm font-semibold text-gray-900 dark:text-white">
//           May <span className="font-normal text-gray-500 dark:text-gray-400">2025</span>
//         </span>
//       </div>
//       <div className="grid grid-cols-7 gap-1 text-center">
//         {days.map((day) => (
//           <div key={day} className="py-1 text-[10px] font-medium text-gray-400 dark:text-gray-500">
//             {day}
//           </div>
//         ))}
//         {dates.map((date, i) => (
//           <button
//             key={i}
//             disabled={date.disabled}
//             onClick={() => date.d && setSelectedDate(date.d)}
//             className={`
//               relative mx-auto flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-all
//               ${date.disabled ? "invisible" : "cursor-pointer"}
//               ${date.d === selectedDate
//                 ? "bg-gray-900 text-white shadow-lg dark:bg-white dark:text-gray-900"
//                 : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
//               }
//             `}
//           >
//             {date.d}
//             {date.hasDot && date.d !== selectedDate && (
//               <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gray-900 dark:bg-white" />
//             )}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Duration Pills ─────────────────────────────────────
// function DurationPills() {
//   const durations = ["15m", "30m", "45m", "1h"];
//   const [selected, setSelected] = useState("1h");

//   return (
//     <div className="flex flex-wrap gap-2">
//       {durations.map((d) => (
//         <button
//           key={d}
//           onClick={() => setSelected(d)}
//           className={`
//             rounded-lg px-3 py-1.5 text-sm font-medium transition-all
//             ${selected === d
//               ? "border border-gray-200 bg-white text-gray-900 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
//               : "border border-transparent text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
//             }
//           `}
//         >
//           {d}
//         </button>
//       ))}
//     </div>
//   );
// }

// // ─── Scheduling Card ────────────────────────────────────
// function SchedulingCard() {
//   return (
//     <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
//       <div className="flex flex-col lg:flex-row">
//         {/* Left: Meeting Info */}
//         <div className="flex-1 p-6 lg:p-8">
//           <div className="mb-4 flex items-center gap-3">
//             <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
//               <img
//                 src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
//                 alt="Isabella Valce"
//                 className="h-full w-full object-cover"
//               />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500 dark:text-gray-400">Isabella Valce</p>
//               <h3 className="text-lg font-bold text-gray-900 dark:text-white">Photoshoot</h3>
//             </div>
//           </div>

//           <p className="mb-6 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
//             Capture your special moments with our professional photography services today.
//           </p>

//           <div className="mb-4 flex items-center gap-2 text-gray-400 dark:text-gray-500">
//             <Clock className="h-4 w-4" />
//             <DurationPills />
//           </div>

//           <div className="mb-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
//             <MapPin className="h-4 w-4 text-gray-400 dark:text-gray-500" />
//             <span>Rock Wall Woods</span>
//           </div>

//           <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
//             <Globe className="h-4 w-4 text-gray-400 dark:text-gray-500" />
//             <span className="flex items-center gap-1">
//               South America/Rio de Janeiro <ChevronDown className="h-3 w-3" />
//             </span>
//           </div>
//         </div>

//         {/* Right: Calendar */}
//         <div className="border-t border-gray-100 p-6 dark:border-gray-800 lg:border-t-0 lg:border-l">
//           <MiniCalendar />
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Trust Badges ───────────────────────────────────────
// function TrustBadges() {
//   return (
//     <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
//       {/* Trustpilot */}
//       <div className="flex items-center gap-2">
//         <div className="flex gap-0.5">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               className={`h-4 w-4 ${i < 4 ? "fill-green-500 text-green-500" : "fill-green-500/50 text-green-500/50"}`}
//             />
//           ))}
//         </div>
//         <div className="flex items-center gap-1 text-xs font-semibold text-gray-700 dark:text-gray-300">
//           <Star className="h-3 w-3 fill-gray-900 text-gray-900 dark:fill-white dark:text-white" />
//           Trustpilot
//         </div>
//       </div>

//       {/* Product Hunt */}
//       <div className="flex items-center gap-1">
//         {[...Array(5)].map((_, i) => (
//           <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
//         ))}
//         <div className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
//           P
//         </div>
//       </div>

//       {/* G2 */}
//       <div className="flex items-center gap-1">
//         {[...Array(5)].map((_, i) => (
//           <Star
//             key={i}
//             className={`h-4 w-4 ${i < 4 ? "fill-red-500 text-red-500" : "fill-red-500/60 text-red-500/60"}`}
//           />
//         ))}
//         <div className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
//           G
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Hero Section ───────────────────────────────────────
// export default function SchedulingSection() {
//   return (
//     <section className="relative overflow-hidden bg-white/50">
//       {/* Subtle background gradient */}
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gray-200/50 via-transparent to-transparent dark:from-gray-800/30" />

//       <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
//         <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
//           {/* Left Column */}
//           <div className="max-w-xl">
//             {/* Badge */}
//             <button className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-600 shadow-sm transition-all hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-gray-700">
//               Cal.com launches v6.7
//               <ChevronRight className="h-3 w-3" />
//             </button>

//             {/* Headline */}
//             <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
//               The better way to schedule your meetings
//             </h1>

//             {/* Subtitle */}
//             <p className="mb-8 text-base leading-relaxed text-gray-500 sm:text-lg dark:text-gray-400">
//               A fully customizable scheduling software for individuals, businesses taking calls and
//               developers building scheduling platforms where users meet users.
//             </p>

//             {/* CTAs */}
//             <div className="flex flex-col gap-3 sm:flex-row">
//               <button className="inline-flex items-center justify-center gap-3 rounded-xl bg-gray-900 px-6 py-3.5 text-sm font-medium text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100">
//                 <GoogleIcon className="h-5 w-5" />
//                 Sign up with Google
//               </button>
//             </div>

//             <button className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-6 py-3.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-100 sm:w-auto dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800">
//               Sign up with email
//               <ChevronRight className="h-4 w-4" />
//             </button>

//             <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
//               No credit card required
//             </p>
//           </div>

//           {/* Right Column */}
//           <div className="relative">
//             <SchedulingCard />
//           </div>
//         </div>

//         {/* Trust Badges */}
//         <TrustBadges />
//       </div>
//     </section>
//   );
// }


"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight, Globe, MapPin, Clock } from "lucide-react";

/* ─── Google Icon ───────────────────────────── */
function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.75 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

/* ─── Star Icon ─────────────────────────────── */
function StarIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* ─── Navbar ────────────────────────────────── */
function Navbar() {
  const links = [
    { label: "Solutions", hasDropdown: true },
    { label: "Enterprise", hasDropdown: false },
    { label: "Cal.ai", hasDropdown: false },
    { label: "Developer", hasDropdown: true },
    { label: "Resources", hasDropdown: true },
    { label: "Pricing", hasDropdown: false },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-3.5">
        <div className="text-[22px] font-bold tracking-tight text-gray-900">Cal.com</div>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.label}
              className="group flex items-center gap-1 text-[13px] font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              {link.label}
              {link.hasDropdown && (
                <ChevronDown className="h-3.5 w-3.5 text-gray-400 transition-transform group-hover:rotate-180" />
              )}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-1.5 rounded-full bg-[#1a1a1a] px-5 py-2 text-[13px] font-medium text-white transition-all hover:bg-black">
          Go to app
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </nav>
  );
}

/* ─── Mini Calendar ─────────────────────────── */
function MiniCalendar() {
  const [selected, setSelected] = useState(7);
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const dates: { d: number | null; dot?: boolean }[] = [
    { d: null }, { d: null }, { d: null },
    { d: 1, dot: true }, { d: 2 }, { d: 3 }, { d: 4 },
    { d: 5 }, { d: 6, dot: true }, { d: 7 }, { d: 8 }, { d: 9, dot: true }, { d: 10 }, { d: 11 },
    { d: 12 }, { d: 13 }, { d: 14 }, { d: 15 }, { d: 16 }, { d: 17 }, { d: 18 },
    { d: 19 }, { d: 20 }, { d: 21 }, { d: 22 }, { d: 23 }, { d: 24 }, { d: 25 },
    { d: 26 }, { d: 27 }, { d: 28 }, { d: 29 }, { d: 30 }, { d: 31 }, { d: null },
  ];

  return (
    <div className="w-full absolute">
      <div className="mb-4 text-[14px] font-semibold text-gray-900">
        May <span className="font-normal text-gray-500">2025</span>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center ">
        {days.map((d) => (
          <div key={d} className="py-1 gap-x-1 text-[14px] font-medium text-gray-400">{d}</div>
        ))}
        {dates.map((date, i) => {
          if (date.d === null) return <div key={i} className="h-9 w-9" />;
          const isSelected = date.d === selected;
          return (
            <div className="flex !w-fit gap-x-1">
            <button
              key={i}
              onClick={() => setSelected(date.d!)}
              className={`relative flex h-12 w-12 bg-[#E5E7EB] items-center justify-center rounded-md text-[13px] font-medium transition-all ${
                isSelected
                  ? "bg-[#374151] text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {date.d}
              {date.dot && !isSelected && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gray-900" />
              )}
            </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Duration Pills ────────────────────────── */
function DurationPills() {
  const options = ["15m", "30m", "45m", "1h"];
  const [selected, setSelected] = useState("1h");

  return (
    <div className="flex gap-1.5 bg-[#F3F4F6] rounded-md">
      {options.map((opt) => {
        const isSelected = opt === selected;
        return (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition-all ${
              isSelected
                ? "border border-gray-200 bg-white text-gray-900 shadow-sm"
                : "border border-transparent text-gray-500 hover:bg-gray-50"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Scheduling Card ───────────────────────── */
function SchedulingCard() {
  return (
    <div className="overflow-hidden h-[60vh] rounded-l-2xl border border-gray-200 bg-white ">
      <div className="flex flex-col lg:flex-row">
        {/* Left: Meeting Info */}
        <div className="flex-1 p-7 w-fit !max-w-fit">
          <div className="mb-4 flex flex-col items-start gap-3">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
              alt="Isabella Valce"
              className="h-7 w-7 rounded-full object-cover ring-2 ring-gray-100"
            />
            <div>
              <p className="text-[13px] text-gray-500">Isabella Valce</p>
              <h3 className="text-[17px] font-bold text-gray-900">Photoshoot</h3>
            </div>
          </div>

          <p className="mb-5 text-[14px] w-[15vw] leading-relaxed text-gray-500">
            Capture your special moments with our professional photography services today.
          </p>

          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <DurationPills />
          </div>

          <div className="mb-2.5 flex items-center gap-2 text-[13px] text-gray-600">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>Rock Wall Woods</span>
          </div>

          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <Globe className="h-4 w-4 text-gray-400" />
            <span className="flex items-center gap-1">
              South America/Rio de Janeiro
              <ChevronDown className="h-3 w-3 text-gray-400" />
            </span>
          </div>
        </div>

        {/* Right: Calendar */}
        <div className="border-t border-gray-100 p-7 lg:border-t-0 lg:border-l">
          <MiniCalendar />
        </div>
      </div>
    </div>
  );
}

/* ─── Trust Badges ──────────────────────────── */
function TrustBadges() {
  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-10">
      {/* Trustpilot */}
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <StarIcon key={i} className="h-4 w-4 text-[#00b67a]" />
          ))}
          <StarIcon className="h-4 w-4 text-[#00b67a]/40" />
        </div>
        <div className="flex items-center gap-1 text-[12px] font-bold text-gray-800">
          <StarIcon className="h-3.5 w-3.5 text-gray-900" />
          Trustpilot
        </div>
      </div>

      {/* Product Hunt */}
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} className="h-4 w-4 text-[#f59e0b]" />
        ))}
        <div className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6154] text-[10px] font-bold text-white">
          P
        </div>
      </div>

      {/* G2 */}
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3].map((i) => (
          <StarIcon key={i} className="h-4 w-4 text-[#ef4444]" />
        ))}
        <StarIcon className="h-4 w-4 text-[#ef4444]/60" />
        <div className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ef4444] text-[10px] font-bold text-white">
          G
        </div>
      </div>
    </div>
  );
}

/* ─── Hero Section ──────────────────────────── */
function HeroSection() {
  return (
    <section className="relative bg-[#F4F4F4] !h-screen flex justify-center items-center">
      <div className="p-2 border rounded-2xl border-neutral-300 shadow-sm">
        <div className="grid items-center gap-10 lg:grid-cols-2 bg-white pl-16 py-10 rounded-lg shadow-lg h-[90vh]">
          {/* Left */}
          <div className="max-w-[520px] pt-4">
            <button className="mb-7 inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-[12px] font-medium text-gray-600 shadow-sm transition-all hover:border-gray-300">
              Cal.com launches v6.7
              <ChevronRight className="h-3 w-3 text-gray-400" />
            </button>

            <h1 className="mb-6 text-[62px] font-bold leading-[1.08] tracking-tight text-[#111827]">
              The better way to schedule your meetings
            </h1>

            <p className="mb-8 text-[15px] leading-[1.65] text-gray-500">
              A fully customizable scheduling software for individuals, businesses taking calls and
              developers building scheduling platforms where users meet users.
            </p>

            <div className="flex flex-col gap-3">
              <button className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1a1a1a] px-6 py-2.5 text-[14px] font-medium text-white shadow-md transition-all hover:bg-black hover:shadow-lg sm:w-auto">
                <GoogleIcon />
                Sign up with Google
              </button>

              <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-[#f3f4f6] px-6 py-2.5 text-[14px] font-medium text-gray-700 transition-all hover:bg-gray-200 sm:w-auto">
                Sign up with email
                <ChevronRight className="h-4 w-4 text-gray-500" />
              </button>
            </div>

            <p className="mt-3 text-[12px] text-gray-400">No credit card required</p>
          </div>

          {/* Right */}
          <div className="relative !overflow-hidden">
            <SchedulingCard />
          </div>
        </div>
        </div>
    </section>
  );
}

/* ─── Main Page ─────────────────────────────── */
export default function SchedulingSection() {
  return (
    <main className="!relative !h-screen !min-h-screen">
      {/* <Navbar /> */}
      <HeroSection />
    </main>
  );
}