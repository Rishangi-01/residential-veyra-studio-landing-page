
"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { contactFormData } from "../../data";

const burgundy = "#26382D";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

type IconName = "pin" | "phone" | "mail" | "clock" | "arrow";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "pin":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 4.18 2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
  }
}

const inputClass =
  "mt-2.5 w-full min-w-0 rounded-sm border border-[#e6e3e0] bg-white/90 px-3.5 py-2 text-sm text-[#25252a] outline-none transition duration-300 placeholder:text-[#a0a0a5] hover:border-[#c9b0b4] focus:border-[#26382D] focus:ring-2 focus:ring-[#26382D]/10";

const labelClass =
  "block text-sm font-medium text-[#24242a]";

export default function ContactFormSection() {
  const reduceMotion = useReducedMotion();
  const data = contactFormData;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const animation = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: {
            duration: 0.65,
            delay,
            ease: [0.22, 1, 0.36, 1] as [
              number,
              number,
              number,
              number,
            ],
          },
        };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitted(false);

   
    await new Promise((resolve) => setTimeout(resolve, 500));

    setSubmitted(true);
    setIsSubmitting(false);
    event.currentTarget.reset();
  }

  return (
    <section
      id="contact"
      aria-label={data.ariaLabel}
      className="overflow-hidden bg-white py-6 sm:py-12 lg:py-16 lg:pb-16 lg:pt-12 w-[100%]"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:px-[3.8%] xl:gap-12 px-6 sm:px-10 lg:px-10 xl:px-12">

        <motion.div
          {...animation()}
          className="min-w-0 border border-[#efebe6] bg-[#fbf9f6] p-5 shadow-[0_5px_30px_rgba(30,20,10,0.025)] sm:p-8 md:p-10 xl:p-11"
        >
          <div className="mb-3 flex items-center gap-5 sm:mb-3">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#26382D] sm:text-sm">
              {data.sendMessageEyebrow}
            </span>
            <span className="h-[2px] w-16 bg-[#26382D]/50 sm:w-20" />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-tight tracking-[-0.045em] text-[#111318] sm:text-5xl xl:text-[52px]">
            {data.titleFirst} <span className="text-[#26382D]">{data.titleHighlight}</span>
          </h2>

          <p className="mt-2 max-w-[510px] text-base leading-7 text-[#85858d]">
            {data.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3 sm:mt-5 sm:space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3">
              <motion.div {...animation(0.05)}>
                <label htmlFor="contact-name" className={labelClass}>
                  {data.fields.fullName.label} <span className="text-[#26382D]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={data.fields.fullName.placeholder}
                  className={inputClass}
                  required
                  maxLength={100}
                />
              </motion.div>

              <motion.div {...animation(0.1)}>
                <label htmlFor="contact-email" className={labelClass}>
                  {data.fields.email.label} <span className="text-[#26382D]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={data.fields.email.placeholder}
                  className={inputClass}
                  required
                  maxLength={254}
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5">
              <motion.div {...animation(0.15)}>
                <label htmlFor="contact-phone" className={labelClass}>
                  {data.fields.phone.label} <span className="text-[#26382D]">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={data.fields.phone.placeholder}
                  className={inputClass}
                  required
                  maxLength={25}
                />
              </motion.div>

              <motion.div {...animation(0.2)}>
                <label htmlFor="project-type" className={labelClass}>
                  {data.fields.projectType.label}
                </label>
                <select
                  id="project-type"
                  name="projectType"
                  defaultValue=""
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    {data.fields.projectType.placeholder}
                  </option>
                  {data.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </motion.div>
            </div>

           
            <motion.div {...animation(0.3)}>
              <label htmlFor="contact-message" className={labelClass}>
                {data.fields.message.label} <span className="text-[#26382D]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder={data.fields.message.placeholder}
                className={`${inputClass} min-h-[100px] resize-y sm:min-h-[110px]`}
                required
                maxLength={5000}
              />
            </motion.div>

            <motion.div {...animation(0.35)} className="pt-1">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex min-h-[45px] w-full items-center justify-between gap-4 bg-[#26382D] px-5 py-2 text-white shadow-sm transition-colors duration-300 hover:bg-[#385a45] disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[235px] sm:px-6"
              >
                <span className="text-sm font-medium sm:text-base">
                  {isSubmitting ? data.submittingLabel : data.submitLabel}
                </span>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#26382D] transition-transform duration-300 group-hover:translate-x-1">
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </motion.button>

              {submitted && (
                <p
                  role="status"
                  className="mt-4 text-sm text-green-700"
                >
                  {data.successMessage}
                </p>
              )}
            </motion.div>
          </form>
        </motion.div>

        <div className="min-w-0 space-y-7 sm:space-y-8 lg:pt-3">
          <motion.div {...animation(0.1)}>
            <div className="mb-4 flex items-center gap-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#26382D] sm:text-sm">
                {data.locationEyebrow}
              </span>
              <span className="h-[2px] w-16 bg-[#26382D]/50 sm:w-20" />
            </div>

            <h2 className="font-serif text-4xl font-medium leading-tight tracking-[-0.045em] text-[#111318] sm:text-5xl">
              {data.locationTitleFirst} <span className="text-[#26382D]">{data.locationTitleHighlight}</span>
            </h2>

            <p className="mt-4 max-w-[600px] text-base leading-7 text-[#85858d]">
              {data.locationDescription}
            </p>
          </motion.div>

          <motion.div
            {...animation(0.18)}
            className="group relative isolate h-[270px] overflow-hidden rounded-lg border border-[#ece8e4] bg-[#edf2f5] sm:h-[330px] lg:h-[315px] xl:h-[420px]"
          >
            <iframe
              title={data.mapTitle}
              src={data.mapUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Floating location card */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex w-[min(90%,320px)] -translate-x-1/2 -translate-y-1/2 items-center gap-4 rounded-lg border border-white/70 bg-white/95 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.13)] backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-[55%]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#26382D] text-white">
                <Icon name="pin" className="h-6 w-6" />
              </span>

              <span className="min-w-0">
                <span className="block font-semibold text-[#202027]">
                  {data.studioName}
                </span>
                <span className="mt-1 block text-sm leading-5 text-[#777780]">
                  {data.mapAddressLines[0]}
                  <br />
                  {data.mapAddressLines[1]}
                </span>
              </span>
            </div>
          </motion.div>

         
        </div>
      </div>
    </section>
  );
}
