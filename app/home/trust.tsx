
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* ─── Animated counter hook ─── */
function useCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let startTime: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [active, target, duration]);

  return count;
}

/* ─── Stat card ─── */
interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
  description: string;
  delay: number;
  active: boolean;
}

function StatCard({
  icon,
  value,
  suffix = "",
  label,
  description,
  delay,
  active,
}: StatCardProps) {
  const [go, setGo] = useState(false);
  const count = useCounter(value, 2000, go);

  useEffect(() => {
    if (!active) return;

    const timer = window.setTimeout(() => {
      setGo(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [active, delay]);

  return (
    <div className="group relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden border border-gray-200 bg-white px-5 py-9 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:px-7">

      {/* Red top accent */}
      <div className="absolute left-0 right-0 top-0 h-[4px] origin-left scale-x-100 bg-blue-500 transition-transform duration-500 group-hover:scale-x-100" />

      {/* Subtle decorative circle */}
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full border-[18px] border-gray-50 transition-transform duration-700 group-hover:scale-125" />

      {/* Icon */}
      <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center text-blue-600 transition-transform duration-500 group-hover:-translate-y-1">
        {icon}
      </div>

      {/* Number */}
      <div className="relative z-10 mb-3 flex items-end justify-center gap-1">
        <span className="text-4xl font-black leading-none tracking-tight text-gray-900 sm:text-[42px]">
          {count.toLocaleString("en-US")}
        </span>

        <span className="mb-[2px] text-3xl font-black leading-none text-blue-500">
          {suffix}
        </span>
      </div>

      {/* Label */}
      <h3 className="relative z-10 text-sm font-bold tracking-wide text-gray-800">
        {label}
      </h3>

      {/* Description */}
      <p className="relative z-10 mt-2 max-w-[210px] text-xs leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}

/* ─── SVG Icons ─── */
const SatisfactionIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14"
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="24" />
    <path d="M21 35c2.5 5 6 7 11 7s8.5-2 11-7" />
    <circle cx="23" cy="25" r="2" fill="currentColor" />
    <circle cx="41" cy="25" r="2" fill="currentColor" />
  </svg>
);

const ExperienceIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14"
    aria-hidden="true"
  >
    <circle cx="32" cy="26" r="18" />
    <path d="M32 15v12l8 5" />
    <path d="M20 42l-5 14 17-7 17 7-5-14" />
  </svg>
);

const ProjectIcon = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-14 w-14"
    aria-hidden="true"
  >
    <rect x="13" y="9" width="38" height="46" rx="3" />
    <path d="M22 21h20M22 30h12" />
    <path d="m22 42 6 6 14-14" />
  </svg>
);

/* ─── Main Trust Section ─── */
export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

    const fadeUp = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" as const },
        },
    };

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: <SatisfactionIcon />,
      value: 100,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Building lasting relationships through dependable service.",
      delay: 0,
    },
    {
      icon: <ExperienceIcon />,
      value: 6,
      suffix: "+",
      label: "Years of Experience",
      description: "Experience and expertise across our service operations.",
      delay: 180,
    },
    {
      icon: <ProjectIcon />,
      value: 100,
      suffix: "%",
      label: "Project Completion",
      description: "A commitment to delivering quality project outcomes.",
      delay: 360,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-6 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-14 lg:flex-row lg:items-center lg:gap-16">

        {/* LEFT: TEXT CONTENT */}
        <div
          className={`w-full flex-1 transition-all duration-1000 ${active
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
            }`}
        >
          {/* Section label */}
          <p className="mb-5 flex items-center gap-3 text-sm font-bold tracking-wide text-blue-500">
            Why Choose OTOAB
          </p>

          {/* Heading */}
          <h2 className="max-w-xl text-4xl font-black leading-[1.12] tracking-tight text-gray-900 sm:text-5xl lg:text-[54px]">
            A Commitment to
            <span className="block text-blue-500">
              Excellence.
            </span>
          </h2>

          {/* Red divider */}
          <div className="mt-7 h-[4px] w-24 bg-blue-500" />

          {/* Description */}
          <p className="mt-7 max-w-xl text-[15px] leading-8 text-gray-500 sm:text-base">
            At OTOAB International, we are committed to providing
            dependable, innovative and cost-effective solutions.
            We approach every project with professionalism,
            attention to detail and a dedication to delivering
            quality services that meet our clients&apos; needs.
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-8 text-gray-500 sm:text-base">
            Our focus on reliability, customer satisfaction and
            continuous improvement drives us to build lasting
            partnerships and deliver meaningful results.
          </p>

          {/* CTA */}
          <motion.div variants={fadeUp} className="mt-9">
            <Link
              href="/about"
              className="group inline-flex items-center gap-5 rounded-full bg-[#171717] py-4 pl-7 pr-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500"
            >
              Work with us

              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 transition-all duration-300 group-hover:bg-white group-hover:text-blue-500">
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT: STATISTICS GRID */}
        <div className="grid w-full flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              delay={stat.delay}
              active={active}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
