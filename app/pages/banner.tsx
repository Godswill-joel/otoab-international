
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

interface HeroBannerProps {
  title: string;
  description?: string;
  image: string;
  buttonText?: string;
  buttonLink?: string;
  height?: string;
  eyebrow?: string;
}

export default function HeroBanner({
  title,
  description,
  image,
  buttonText = "Contact Us",
  buttonLink = "/contact",
  height = "620px",
  eyebrow,
}: HeroBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate flex w-full items-center overflow-hidden bg-black"
      style={{ minHeight: height }}
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{
          scale: shouldReduceMotion ? 1 : 1.08,
        }}
        animate={{ scale: 1 }}
        transition={{
          duration: 12,
          ease: "linear",
        }}
      >
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      {/* OPTIONAL GRADIENT */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

      {/* HERO CONTENT */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center px-6 py-24 lg:px-20">
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="max-w-[780px] pt-10 text-white"
        >
          {/* EYEBROW */}
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500"
            >
              <span className="h-[2px] w-9 bg-blue-500" />
              {eyebrow}
            </motion.p>
          )}

          {/* TITLE */}
          <h1 className="mb-6 text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {/* DESCRIPTION */}
          {description && (
            <p className="mb-8 max-w-[760px] text-base leading-relaxed text-gray-200 sm:text-lg lg:text-xl">
              {description}
            </p>
          )}

          {/* CTA BUTTON */}
          {buttonText && (
            <Link
              href={buttonLink}
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-blue-500 px-8 py-3 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20"
            >
              {buttonText}

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
