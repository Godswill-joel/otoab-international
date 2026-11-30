
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { services } from "@/app/data/data";

export default function ServicesPage() {
  const reduceMotion = useReducedMotion();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
      visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut" as const },
      },
  };

  return (
    <main className="overflow-hidden bg-white text-[#171717]">

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-32 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
              <span className="h-px w-10 bg-blue-600" />
              What We Do
            </p>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[90px]">
              Building
              <span className="block font-normal italic text-blue-600">
                Possibilities.
              </span>
            </h1>

            <div className="mt-9 flex flex-col justify-between gap-8 border-t border-gray-200 pt-7 md:flex-row md:items-end">
              <p className="max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
                At OTOAB International, we provide a range of engineering,
                construction and facility solutions designed to meet diverse
                project requirements. Our services combine technical expertise,
                dependable execution and a commitment to quality.
              </p>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                Engineering / Construction / Facilities
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDITORIAL SERVICE SECTIONS */}
      <section className="pb-24 md:pb-32">
        {services.map((service, index) => {
          const reverse = index % 2 !== 0;
          const number = String(index + 1).padStart(2, "0");

          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`group relative grid min-h-[480px] items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-12 md:gap-8 md:px-12 md:py-20 lg:px-16 ${
                index % 2 === 0 ? "bg-[#f7f7f7]" : "bg-white"
              }`}
            >
              {/* IMAGE */}
              <div
                className={`relative min-h-[280px] overflow-hidden sm:min-h-[380px] md:col-span-7 md:min-h-[440px] ${
                  reverse ? "md:col-start-6 md:row-start-1" : "md:col-start-1"
                }`}
              >
                <Link
                  href={service.href}
                  aria-label={`Explore ${service.title} ${service.subtitle}`}
                  className="absolute inset-0"
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} ${service.subtitle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </Link>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

                <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                  OTOAB International
                </span>
              </div>

              {/* CONTENT */}
              <div
                className={`relative z-10 md:col-span-5 ${
                  reverse
                    ? "md:col-start-1 md:row-start-1 md:pl-4 lg:pl-12"
                    : "md:col-start-8 md:pl-4 lg:pl-12"
                }`}
              >
                <span className="pointer-events-none absolute -top-16 right-0 select-none text-[100px] font-bold leading-none text-gray-100 sm:text-[140px] md:-top-24 md:text-[180px]">
                  {number}
                </span>

                <div className="relative">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                    Service {number}
                  </p>

                  <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                    {service.title}
                    <span className="block font-normal text-gray-500">
                      {service.subtitle}
                    </span>
                  </h2>

                  <div className="my-7 h-[3px] w-14 bg-blue-600 transition-all duration-500 group-hover:w-24" />

                  <p className="max-w-md text-sm leading-8 text-gray-600 sm:text-base">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-8 inline-flex items-center gap-4 border-b border-red-600 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-blue-600"
                  >
                    Explore Service
                    <MoveUpRight
                      size={17}
                      className="text-blue-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      
{/* CONTACT SECTION */}
<section className="relative overflow-hidden bg-[#F1F5FB] px-5 py-20 text-gray-900 sm:px-8 md:py-28 lg:px-16">
  <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-blue-900/10" />
  <div className="pointer-events-none absolute -right-5 -top-16 h-64 w-64 rounded-full border border-blue-900/10" />

  <motion.div
    initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end"
  >
    <div className="max-w-2xl">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
        Lets Work Together
      </p>

      <h2 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
        Have a project
        <span className="block font-normal italic text-gray-500">
          in mind?
        </span>
      </h2>

      <p className="mt-6 max-w-lg text-sm leading-8 text-gray-600 sm:text-base">
        Speak with our team about your project requirements and discover
        how OTOAB International can support you.
      </p>
    </div>

    <motion.div variants={fadeUp} className="mt-9">
      <Link
        href="/contact"
        className="group inline-flex items-center gap-5 rounded-full bg-[#171717] py-4 pl-7 pr-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-600"
      >
        Contact Us

        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 transition-all duration-300 group-hover:bg-white group-hover:text-blue-600">
          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </span>
      </Link>
    </motion.div>
  </motion.div>
</section>

    </main>
  );
}

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "motion/react";
// import { ArrowUpRight } from "lucide-react";
// import { services } from "@/app/data/data";

// export default function ServicesPage() {
//   const shouldReduceMotion = useReducedMotion();
  
//   const fadeUp = {
//     hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: { duration: 0.8, ease: "easeOut" as const },
//     },
// };
//   return (
//     <main className="bg-white">

//       {/* PAGE INTRODUCTION */}
//       <section className="w-full overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-20 md:px-12 lg:px-16">
//         <div className="mx-auto max-w-7xl">
//           <motion.div
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="mx-auto max-w-3xl text-center"
//           >
//             <motion.p
//               initial={{ opacity: 0, letterSpacing: "0.05em" }}
//               animate={{ opacity: 1, letterSpacing: "0.25em" }}
//               transition={{ duration: 0.8 }}
//               className="mb-3 text-sm font-semibold uppercase text-red-600"
//             >
//               What We Do
//             </motion.p>

//             <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
//               Our Services
//             </h1>

//             <div className="mx-auto mt-5 h-1 w-24 bg-red-600" />

//             <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
//               At OTOAB International, we provide a range of engineering,
//               construction and facility solutions designed to meet
//               diverse project requirements. Our services combine
//               technical expertise, dependable execution and a
//               commitment to quality.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* SERVICES TIMELINE */}
//       <section className="w-full overflow-hidden px-5 pb-24 sm:px-8 md:px-12 lg:px-16">
//         <div className="mx-auto max-w-7xl">

//           {/* DESKTOP TIMELINE */}
//           <div className="relative hidden md:block">

//             {/* Centre vertical line */}
//             <motion.div
//               initial={{ scaleY: 0 }}
//               whileInView={{ scaleY: 1 }}
//               viewport={{ once: true, amount: 0.05 }}
//               transition={{
//                 duration: 2,
//                 ease: "easeInOut",
//               }}
//               className="absolute bottom-0 left-1/2 top-0 w-1 origin-top -translate-x-1/2 bg-red-600"
//             />

//             <div className="space-y-24 lg:space-y-28">
//               {services.map((service, index) => (
//                 <ServiceCard
//                   key={service.id}
//                   service={service}
//                   index={index}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* MOBILE TIMELINE */}
//           <div className="relative md:hidden">

//             <motion.div
//               initial={{ scaleY: 0 }}
//               whileInView={{ scaleY: 1 }}
//               viewport={{ once: true, amount: 0.05 }}
//               transition={{
//                 duration: 1.8,
//                 ease: "easeInOut",
//               }}
//               className="absolute bottom-0 left-[15px] top-0 w-1 origin-top bg-red-600"
//             />

//             <div className="space-y-14">
//               {services.map((service, index) => (
//                 <MobileServiceCard
//                   key={service.id}
//                   service={service}
//                   index={index}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT CTA */}
//       <section className="border-t border-gray-100 bg-[#f8f9fa] px-5 py-20 sm:px-8 md:px-12 lg:px-16">
//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left"
//         >
//           <div className="max-w-2xl">
//             <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">
//               Lets Work Together
//             </p>

//             <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
//               Looking for a Reliable Project Partner?
//             </h2>

//             <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
//               Speak with our team about your project requirements
//               and discover how OTOAB International can support you.
//             </p>
//           </div>

//           <motion.div variants={fadeUp} className="mt-9">
//             <Link
//               href="/contact"
//               className="group inline-flex items-center gap-5 rounded-full bg-[#171717] py-4 pl-7 pr-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-600"
//             >
//               Contact US

//               <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 transition-all duration-300 group-hover:bg-white group-hover:text-red-600">
//                 <ArrowUpRight
//                   size={19}
//                   className="transition-transform duration-300 group-hover:rotate-45"
//                 />
//               </span>
//             </Link>
//           </motion.div>
//         </motion.div>
//       </section>

//     </main>
//   );
// }


// /* ─────────────────────────────────────
//    DESKTOP SERVICE CARD
// ───────────────────────────────────── */

// function ServiceCard({
//   service,
//   index,
// }: {
//   service: (typeof services)[number];
//   index: number;
// }) {
//   const reversed = index % 2 !== 0;

//   return (
//     <motion.article
//       initial={{ opacity: 0, y: 60 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{
//         duration: 0.8,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="relative grid items-center gap-8 md:grid-cols-2 md:gap-20"
//     >
//       {/* TIMELINE DOT */}
//       <motion.div
//         initial={{ scale: 0, opacity: 0 }}
//         whileInView={{ scale: 1, opacity: 1 }}
//         viewport={{ once: true, amount: 0.5 }}
//         transition={{
//           duration: 0.5,
//           delay: 0.2,
//           type: "spring",
//           stiffness: 200,
//         }}
//         className="absolute left-1/2 top-1/2 z-20 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-red-600 shadow-lg md:flex"
//       >
//         <span className="absolute h-6 w-6 animate-ping rounded-full bg-red-600/20" />
//         <span className="relative h-2 w-2 rounded-full bg-white" />
//       </motion.div>

//       {/* CONNECTING LINE */}
//       <motion.div
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{ duration: 0.5, delay: 0.25 }}
//         className={`absolute top-1/2 z-10 hidden h-1 w-10 bg-red-600 md:block ${reversed
//             ? "right-1/2 mr-3 origin-right"
//             : "left-1/2 ml-3 origin-left"
//           }`}
//       />

//       {/* IMAGE */}
//       <motion.div
//         initial={{
//           opacity: 0,
//           x: reversed ? 70 : -70,
//         }}
//         whileInView={{ opacity: 1, x: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{
//           duration: 0.8,
//           delay: 0.1,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//         whileHover={{ y: -8 }}
//         className={`group relative ${reversed ? "md:order-2" : ""
//           }`}
//       >
//         <Link
//           href={service.href}
//           aria-label={`Explore ${service.title} ${service.subtitle}`}
//           className="relative block aspect-[16/10] w-full overflow-hidden shadow-md"
//         >
//           <Image
//             src={service.image}
//             alt={`${service.title} ${service.subtitle}`}
//             fill
//             sizes="(max-width: 1024px) 50vw, 600px"
//             className="object-cover transition-transform duration-1000 group-hover:scale-105"
//           />

//           <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

//           <div className="absolute bottom-0 left-0 h-1 w-20 bg-red-600 transition-all duration-500 group-hover:w-full" />
//         </Link>

//         {/* IMAGE NUMBER LABEL */}
//         <motion.div
//           initial={{ opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.4, duration: 0.5 }}
//           className="absolute left-5 top-5 bg-white px-5 py-3 shadow-lg"
//         >
//           <p className="text-lg font-bold text-red-600">
//             {String(index + 1).padStart(2, "0")}
//           </p>
//         </motion.div>
//       </motion.div>

//       {/* SERVICE CONTENT */}
//       <motion.div
//         initial={{
//           opacity: 0,
//           x: reversed ? -70 : 70,
//         }}
//         whileInView={{ opacity: 1, x: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{
//           duration: 0.8,
//           delay: 0.2,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//         className={`max-w-xl ${reversed ? "md:order-1 md:pr-10" : "md:pl-10"
//           }`}
//       >
//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.45 }}
//           className="text-2xl font-bold tracking-[0.2em] text-red-600"
//         >
//           {String(index + 1).padStart(2, "0")}
//         </motion.p>

//         <h2 className="mt-2 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
//           {service.title} {service.subtitle}
//         </h2>

//         <motion.div
//           initial={{ width: 0 }}
//           whileInView={{ width: 100 }}
//           viewport={{ once: true }}
//           transition={{
//             delay: 0.45,
//             duration: 0.5,
//           }}
//           className="mt-5 h-1 bg-red-600"
//         />

//         <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
//           {service.description}
//         </p>

//         <Link
//           href={service.href}
//           className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-red-600 transition-colors duration-300 hover:text-gray-900"
//         >
//           Explore Service
//           <ArrowUpRight size={16} />
//         </Link>
//       </motion.div>
//     </motion.article>
//   );
// }


// /* ─────────────────────────────────────
//    MOBILE SERVICE CARD
// ───────────────────────────────────── */

// function MobileServiceCard({
//   service,
//   index,
// }: {
//   service: (typeof services)[number];
//   index: number;
// }) {
//   return (
//     <motion.article
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{
//         duration: 0.7,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="relative pl-11"
//     >
//       {/* MOBILE TIMELINE DOT */}
//       <motion.div
//         initial={{ scale: 0, opacity: 0 }}
//         whileInView={{ scale: 1, opacity: 1 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{
//           duration: 0.5,
//           type: "spring",
//           stiffness: 220,
//         }}
//         className="absolute left-0 top-7 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-red-600 shadow-md"
//       >
//         <span className="absolute h-8 w-8 animate-ping rounded-full bg-red-600/20" />
//         <span className="relative text-[9px] font-bold text-white">
//           {String(index + 1).padStart(2, "0")}
//         </span>
//       </motion.div>

//       {/* CONNECTING LINE */}
//       <motion.div
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         viewport={{ once: true, amount: 0.3 }}
//         transition={{ duration: 0.45, delay: 0.15 }}
//         className="absolute left-[15px] top-11 h-1 w-7 origin-left bg-red-600"
//       />

//       {/* CARD */}
//       <div className="overflow-hidden border border-gray-100 bg-white shadow-sm">

//         {/* IMAGE */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.96 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.7 }}
//           className="group relative aspect-[16/10] overflow-hidden"
//         >
//           <Link
//             href={service.href}
//             aria-label={`Explore ${service.title} ${service.subtitle}`}
//             className="absolute inset-0"
//           >
//             <Image
//               src={service.image}
//               alt={`${service.title} ${service.subtitle}`}
//               fill
//               sizes="calc(100vw - 75px)"
//               className="object-cover transition-transform duration-700 group-hover:scale-105"
//             />
//           </Link>

//           <div className="pointer-events-none absolute inset-0 bg-black/10" />

//           <div className="pointer-events-none absolute left-4 top-4 bg-white px-4 py-2 shadow-md">
//             <p className="text-lg font-bold text-red-600">
//               {String(index + 1).padStart(2, "0")}
//             </p>
//           </div>
//         </motion.div>

//         {/* CONTENT */}
//         <div className="p-5 sm:p-6">
//           <motion.p
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//             className="text-2xl font-bold tracking-[0.2em] text-red-600"
//           >
//             {String(index + 1).padStart(2, "0")}
//           </motion.p>

//           <h2 className="mt-2 text-xl font-bold leading-tight text-gray-900 sm:text-2xl">
//             {service.title} {service.subtitle}
//           </h2>

//           <motion.div
//             initial={{ width: 0 }}
//             whileInView={{ width: 100 }}
//             viewport={{ once: true }}
//             transition={{
//               delay: 0.3,
//               duration: 0.45,
//             }}
//             className="mt-4 h-1 bg-blue-500"
//           />

//           <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
//             {service.description}
//           </p>

//           <Link
//             href={service.href}
//             className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-red-600"
//           >
//             Explore Service
//             <ArrowUpRight size={16} />
//           </Link>
//         </div>
//       </div>
//     </motion.article>
//   );
// }
