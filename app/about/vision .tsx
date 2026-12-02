
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Target, Eye, ShieldCheck } from "lucide-react";

export default function AboutSection() {
    const reduceMotion = useReducedMotion();

    const fadeUp = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" as const },
        },
    };

    return (
        <section className="overflow-hidden bg-white">

            {/* ABOUT INTRODUCTION */}
            <div className="px-5 py-20 sm:px-8 md:py-28 lg:px-16">
                <div className="mx-auto max-w-7xl">

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeUp}
                        className="mb-14 max-w-3xl md:mb-20"
                    >
                        <p className="mb-5 flex items-center gap-3 text-2xl font-bold uppercase tracking-[0.3em] text-blue-600">
                            ABOUT OTAOB INTERNATIONAL
                        </p>

                        <h2 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                            Driven by Expertise.
                            <span className="block font-normal text-gray-400">
                                Defined by Excellence.
                            </span>
                        </h2>
                    </motion.div>

                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* IMAGE */}
                        <motion.div
                            initial={{ opacity: 0, x: reduceMotion ? 0 : -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="relative aspect-[5/4] overflow-hidden bg-gray-100">
                                <Image
                                    src="https://res.cloudinary.com/dzhpdvoqd/image/upload/v1795602868/hero4_saffrw.jpg"
                                    alt="OTOAB International industrial operations"
                                    fill
                                    priority={false}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-1000 hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                                <div className="absolute bottom-6 left-6 text-white">
                                    <p className="text-xs font-semibold uppercase tracking-[0.25em]">
                                        OTOAB International
                                    </p>
                                    <p className="mt-2 text-sm text-white/80">
                                        Health • Safety • HSE 
                                    </p>
                                </div>
                            </div>

                            {/* IMAGE ACCENT */}
                            <div className="absolute -bottom-4 -right-4 -z-0 h-28 w-28 border-b-4 border-r-4 border-blue-600" />
                        </motion.div>

                        {/* COMPANY INFORMATION */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={fadeUp}
                            className="relative z-10"
                        >
                            <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                OTOAB International Services Limited is committed to promoting
                                safe, healthy and environmentally responsible operations across
                                engineering, construction and industrial projects. We prioritise
                                the safety of our workforce, clients and stakeholders through
                                responsible work practices, effective safety measures and a
                                strong commitment to quality.
                            </p>

                            <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
                                Our approach places safety at the centre of every operation.
                                We emphasise hazard identification, risk assessment, accident
                                prevention and environmental protection while encouraging
                                continuous safety awareness and compliance with applicable
                                HSE standards. Our goal is to support safer workplaces,
                                protect the environment and deliver projects responsibly.
                            </p>

                            {/* COMPANY VALUES */}
                            <div className="mt-10 space-y-6 border-t border-gray-200 pt-8">

                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-50 text-blue-600">
                                        <ShieldCheck size={21} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">
                                            Commitment to Quality
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Maintaining professional standards and attention to
                                            detail in our work.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-50 text-blue-600">
                                        <Target size={21} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">
                                            Purpose-Driven Solutions
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Understanding client needs and delivering practical
                                            project solutions.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <motion.div variants={fadeUp} className="mt-9">
                                <Link
                                    href="/contact"
                                    className="group inline-flex items-center gap-5 rounded-full bg-[#171717] py-4 pl-7 pr-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500"
                                >
                                    Contact us

                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 transition-all duration-300 group-hover:bg-white group-hover:text-blue-500">
                                        <ArrowUpRight
                                            size={19}
                                            className="transition-transform duration-300 group-hover:rotate-45"
                                        />
                                    </span>
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* VISION SECTION */}
            <div className="relative overflow-hidden bg-[#F3F6FB] px-5 py-20 sm:px-8 md:py-28 lg:px-16">

                {/* DECORATIVE ELEMENTS */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-blue-900/10" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-blue-900/10" />

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center"
                >

                    {/* VISION LABEL */}
                    <div className="md:col-span-4">
                        <div className="flex h-16 w-16 items-center justify-center bg-blue-600 text-white">
                            <Eye size={30} strokeWidth={1.5} />
                        </div>

                        <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                            Our Vision
                        </p>

                        <h2 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                            Looking Ahead.
                        </h2>
                    </div>

                    {/* VISION STATEMENT */}
                    <div className="md:col-span-8 md:border-l md:border-blue-900/10 md:pl-12 lg:pl-20">
                        <span className="text-6xl font-serif leading-none text-blue-600/30">
                            “
                        </span>

                        <p className="max-w-3xl text-2xl font-medium leading-relaxed text-gray-800 sm:text-3xl">
                            To be a trusted and respected provider of safe, reliable and quality-driven engineering,promoting a strong culture of health, safety and environmental responsibility in every project.
                        </p>

                        <div className="mt-9 h-1 w-16 bg-blue-600" />

                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                            The Vision of OTOAB International
                        </p>
                    </div>
                </motion.div>
            </div>

        </section>
    );
}
