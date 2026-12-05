
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { contact } from "@/app/data/data";

type ContactPageProps = {
  address: string;
  email: string;
  phone: string;
};

export default function ContactPage({
  address,
  email,
  phone,
}: ContactPageProps) {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSending) return;

    const form = e.currentTarget;

    setIsSending(true);
    setStatus(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "Our email service is temporarily unavailable. Please try again later.",
      });

      setIsSending(false);
      return;
    }

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        form,
        { publicKey }
      );

      setStatus({
        type: "success",
        message:
          "Thank you for contacting OTOAB International. Your enquiry has been sent successfully.",
      });

      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message:
          "We couldn't send your enquiry. Please check your connection and try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="w-full overflow-hidden bg-white text-[#172033]">
      <section className="px-5 py-14 sm:px-8 md:px-12 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between lg:min-h-[650px]"
          >
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">
                Contact OTOAB International
              </p>

              <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[72px]">
                Safer Workplaces.
                <br />
                Stronger
                <br />
                Operations.
              </h1>

              <div className="mt-9 flex items-center gap-3">
                <span className="h-px w-12 bg-blue-600" />

                <span className="text-sm font-medium text-gray-500">
                  Let&apos;s work together
                </span>
              </div>
            </div>

            {/* COMPANY INTRODUCTION */}
            <div className="mt-16 max-w-xl">
              <p className="text-base leading-8 text-gray-500 sm:text-lg">
                OTOAB International Services Limited is committed to
                supporting safer and more responsible project operations
                through professional Health, Safety and Environmental
                services. We welcome enquiries from organisations seeking
                HSE support, safety solutions and industrial project
                assistance.
              </p>

              {/* CONTACT INFORMATION */}
              <div className="mt-10 grid gap-6 border-t border-gray-100 pt-8 sm:grid-cols-2">

                {/* EMAIL */}
                <a
                  href={`mailto:${email}`}
                  className="group flex items-start gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Mail size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Email Us
                    </p>

                    <p className="break-all text-sm font-medium text-gray-800">
                      {email}
                    </p>
                  </div>
                </a>

                {/* PHONE */}
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="group flex items-start gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Phone size={17} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Call Us
                    </p>

                    <p className="text-sm font-medium text-gray-800">
                      {phone}
                    </p>
                  </div>
                </a>

                {/* ADDRESS */}
                <div className="flex items-start gap-3 sm:col-span-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <MapPin size={17} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Our Office
                    </p>

                    <p className="max-w-sm text-sm leading-6 text-gray-700">
                      {address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="pt-2 lg:pt-4"
          >
            {/* FORM HEADER */}
            <div className="mb-9">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
                Get In Touch
              </p>

              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Hi, Let&apos;s Talk
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                Tell us about your project or HSE requirements.
                We&apos;d be glad to hear from you.
              </p>
            </div>

            {/* EMAILJS FORM */}
            <form
              onSubmit={sendEmail}
              className="space-y-6"
            >
              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Full Name <span className="text-blue-600">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                />
              </div>

              {/* EMAIL AND PHONE */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-600"
                  >
                    Email Address <span className="text-blue-600">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-gray-600"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+234 ..."
                    autoComplete="tel"
                    maxLength={30}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                  />
                </div>
              </div>

              {/* COMPANY */}
              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Company / Organisation
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  autoComplete="organization"
                  maxLength={150}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                />
              </div>

              {/* SERVICE INTEREST */}
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Area of Interest
                  <span className="text-blue-600"> *</span>
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-600 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  {contact.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Details of Your Enquiry
                  <span className="text-blue-600"> *</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  minLength={10}
                  maxLength={5000}
                  required
                  placeholder="Tell us about your project, requirements or how we can assist..."
                  className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5"
                />
              </div>

              {/* STATUS FEEDBACK */}
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role={status.type === "success" ? "status" : "alert"}
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${status.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                    }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      size={19}
                      className="mt-0.5 shrink-0"
                    />
                  )}

                  <p>{status.message}</p>
                </motion.div>
              )}

              {/* SUBMIT BUTTON */}

              <motion.button
                type="submit"
                disabled={isSending}
                className="group inline-flex items-center gap-5 rounded-full bg-[#171717] py-4 pl-7 pr-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending Enquiry..." : "Send Enquiry"}

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 transition-all duration-300 group-hover:bg-white group-hover:text-blue-500">
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>
              </motion.button>


              <p className="text-xs leading-6 text-gray-400">
                By submitting this form, you agree that OTOAB International
                may use your details to respond to your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
         {/* GOOGLE MAPS SECTION */}
         <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-24 max-w-7xl"
        >
          {/* MAP HEADER */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">
                Find Our Office
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#172033] sm:text-4xl">
                Visit Our Location.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500">
                Find our office and get directions to OTOAB International
                Services Limited.
              </p>
            </div>

            {/* DIRECTIONS LINK */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#171717] py-3 pl-6 pr-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500"
            >
              Get Directions

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 transition-all duration-300 group-hover:bg-white group-hover:text-blue-500">
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </span>
            </a>
          </div>

          {/* MAP CONTAINER */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm">
            <iframe
              title="OTOAB International Office Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block w-full grayscale-[15%] transition-all duration-500 group-hover:grayscale-0"
            />

            {/* ADDRESS OVERLAY */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <MapPin size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  OTOAB International
                </p>

                <p className="mt-1 text-sm font-medium leading-5 text-gray-800">
                  {address}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      
      {/* BOTTOM ACCENT */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-200 via-blue-600 to-blue-200" />
    </main>
  );
}
