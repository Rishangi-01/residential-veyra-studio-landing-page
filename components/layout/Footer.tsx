
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { RiMapPin2Fill } from "react-icons/ri";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaLinkedinIn, FaYoutube, FaChevronRight } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { footerData } from "../../data";

const iconMap = {
  RiMapPin2Fill,
  FaPhoneAlt,
  MdEmail,
  CiGlobe,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} as const;

const contactItems = footerData.contactItems.map((item) => ({
  ...item,
  icon: iconMap[item.icon],
}));
const socialLinks = footerData.socialLinks.map((item) => ({
  ...item,
  icon: iconMap[item.icon],
}));
const columns = footerData.columns;

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <footer className="relative isolate overflow-hidden bg-[#100f0e] text-white">

        <div className="absolute inset-0 -z-20">
          <Image
            src={footerData.backgroundImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10" />

        <div className="mx-auto max-w-[1600px] pb-12 pt-14 sm:pb-14 sm:pt-16 px-6 sm:px-10 lg:px-10 xl:px-12 lg:pb-14 lg:pt-20">
          <motion.div
            variants={reveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_1.05fr_1.45fr] lg:gap-8 xl:gap-12"
          >
            {/* Brand column */}
            <div className="min-w-0 col-span-2 lg:col-span-1">
              <Link
                href="/"
                aria-label="Veyra Studio homepage"
                className="group inline-flex max-w-full items-center"
              >
                <Image
                  src={footerData.logo}
                  alt="Veyra Studio — Architecture, Interiors, Design"
                  width={310}
                  height={125}
                  className="h-auto w-[220px] max-w-full object-contain object-left transition-opacity duration-300 group-hover:opacity-80 sm:w-[250px] lg:w-[280px]"
                  priority={false}
                />
              </Link>

              <p className="mt-6 max-w-[370px] text-[13px] leading-[1.85] text-white/75 sm:text-sm">
                {footerData.description}
              </p>

              {/* <Link
                href={footerData.discoverLink.href}
                className="group mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#e0a2ae] transition-colors hover:text-white"
              >
                {footerData.discoverLink.label}
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link> */}
            </div>

            {columns.map((column, columnIndex) => (
              <div
                key={column.title}
                className={`min-w-0 ${columnIndex === 0
                    ? "lg:border-l lg:border-white/10 lg:pl-7"
                    : "lg:border-l lg:border-white/10 lg:pl-7"
                  }`}
              >
                <h2 className="font-serif text-[19px] text-white sm:text-xl">
                  {column.title}
                </h2>

                <div className="mb-5 mt-3 h-px w-8 bg-[#2f6343]" />

                <ul className="space-y-2.5">
                  {column.items.map((item, index) => (
                    <motion.li
                      key={item.href + item.label}
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: reduceMotion ? 0 : index * 0.045,
                      }}
                    >
                      <Link
                        href={item.href}
                        className="group flex w-fit max-w-full items-start gap-2 text-[13px] leading-5 text-white/80 transition-colors duration-300 hover:text-white"
                      >
                        <FaChevronRight
                          size={14}
                          strokeWidth={1.7}
                          className="mt-0.5 shrink-0 text-[#2f6343] transition-transform duration-300 group-hover:translate-x-1"
                        />
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}

            
            <div className="min-w-0 lg:border-l lg:border-white/10 lg:pl-7 col-span-2 lg:col-span-1">
              <h2 className="font-serif text-[19px] text-white sm:text-xl">
                {footerData.contactTitle}
              </h2>

              <div className="mb-6 mt-3 h-px w-8 bg-[#2f6343]" />

              <ul className="space-y-4">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.li
                      key={item.label}
                      initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: reduceMotion ? 0 : index * 0.08,
                      }}
                    >
                      <a
                        href={item.href}
                        target={
                          item.label === "Address" || item.label === "Website"
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.label === "Address" || item.label === "Website"
                            ? "noreferrer"
                            : undefined
                        }
                        className="group flex items-start gap-3.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0a2ae]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2f6343]/50 bg-[#26382D]/20 text-[#e0a2ae] transition-all duration-300 group-hover:border-[#2f6343] group-hover:bg-[#2f6343] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(169,0,49,0.3)]">
                          <Icon size={16} className="block" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 text-[13px] leading-[1.8] text-white/80 transition-colors duration-300 group-hover:text-white">
                          {item.lines.map((line) => (
                            <span key={line} className="block break-words">
                              {line}
                            </span>
                          ))}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>

      </footer>
      <div className="border-t border-[#26382D]/80 bg-[#100f0e]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="text-xs leading-5 text-white/65">
            {footerData.copyright} <a href="https://lestow.com" target="_blank" rel="noreferrer" className="text-[#e0a2ae] transition-colors hover:text-white">{footerData.designedBy}</a> 
          </p>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="group flex h-8 w-8 items-center justify-center rounded-full border border-[#26382D] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#26382D] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon size={15} strokeWidth={1.7} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
