
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";

import {
  FiChevronLeft,
  FiChevronRight,
  FiLinkedin,
  FiInstagram,
  FiMail,
} from "react-icons/fi";

import { teamMembersData, teamAboutData } from "../../data";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function OurTeamMembers() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-team"
      className="relative w-full overflow-hidden bg-[#faf9f7] px-6 sm:px-10 lg:px-10 xl:px-12 py-6 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Team Slider */}
        <div className="relative flex items-center gap-3 sm:gap-4">

          {/* Previous Button */}
          <button
            type="button"
            className="team-prev hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#26382D]/70 text-[#26382D] transition-all duration-300 hover:bg-[#26382D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26382D] lg:flex"
            aria-label={teamAboutData.previousLabel}
          >
            <FiChevronLeft size={22} />
          </button>

          {/* Swiper */}
          <div className="min-w-0 flex-1">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, A11y]}
              navigation={{
                prevEl: ".team-prev",
                nextEl: ".team-next",
              }}
              pagination={{
                el: ".team-pagination",
                clickable: true,
                bulletClass: "team-bullet",
                bulletActiveClass: "team-bullet-active",
              }}
              loop={teamMembersData.length > 4}
              speed={reduceMotion ? 0 : 700}
              spaceBetween={20}
              slidesPerView={1}
              watchOverflow
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1280: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              autoplay={
                reduceMotion
                  ? false
                  : {
                      delay: 4000,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
              }
              className="team-swiper overflow-visible"
            >
              {teamMembersData.map((member, index) => (
                <SwiperSlide key={member.name} className="h-auto">

                  <motion.article
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 22 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : index * 0.06,
                    }}
                    className="group h-full min-w-0 overflow-hidden bg-white shadow-[0_8px_35px_rgba(25,20,20,0.035)] transition-shadow duration-500 hover:shadow-[0_18px_45px_rgba(25,20,20,0.12)]"
                  >

                    {/* Member Image */}
                    <div className="relative aspect-[1.25/1] overflow-hidden bg-[#e9e3dc]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>

                    {/* Member Details */}
                    <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">

                      <h3 className="font-serif text-2xl leading-tight tracking-tight text-[#17191c]">
                        {member.name}
                      </h3>

                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#7b7b7e] sm:text-xs">
                        {member.role}
                      </p>

                      {/* Decorative Line */}
                      <div className="mt-3 h-[2px] w-10 bg-[#26382D] transition-all duration-500 group-hover:w-16" />

                      {/* Social Links */}
                      <div className="mt-5 flex items-center gap-3 text-[#858589]">

                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} ${teamAboutData.linkedInLabel}`}
                          className="transition-colors hover:text-[#26382D] focus-visible:outline-2 focus-visible:outline-[#26382D]"
                        >
                          <FiLinkedin size={19} />
                        </a>

                        <span className="h-4 w-px bg-[#d8d5d2]" />

                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} ${teamAboutData.instagramLabel}`}
                          className="transition-colors hover:text-[#26382D] focus-visible:outline-2 focus-visible:outline-[#26382D]"
                        >
                          <FiInstagram size={19} />
                        </a>

                        <span className="h-4 w-px bg-[#d8d5d2]" />

                        <a
                          href={member.emailHref}
                          aria-label={`${teamAboutData.emailLabelPrefix} ${member.name}`}
                          className="transition-colors hover:text-[#26382D] focus-visible:outline-2 focus-visible:outline-[#26382D]"
                        >
                          <FiMail size={19} />
                        </a>

                      </div>
                    </div>
                  </motion.article>

                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Next Button */}
          <button
            type="button"
            className="team-next hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#26382D]/70 text-[#26382D] transition-all duration-300 hover:bg-[#26382D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26382D] lg:flex"
            aria-label={teamAboutData.nextLabel}
          >
            <FiChevronRight size={22} />
          </button>

        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 flex items-center justify-between sm:mt-10">

          {/* Mobile Controls */}
          <div className="flex gap-2 lg:hidden">

            <button
              type="button"
              className="team-prev-mobile flex h-10 w-10 items-center justify-center rounded-full border border-[#26382D]/60 text-[#26382D] transition hover:bg-[#26382D] hover:text-white"
              aria-label={teamAboutData.previousLabel}
            >
              <FiChevronLeft size={21} />
            </button>

            <button
              type="button"
              className="team-next-mobile flex h-10 w-10 items-center justify-center rounded-full border border-[#26382D]/60 text-[#26382D] transition hover:bg-[#26382D] hover:text-white"
              aria-label={teamAboutData.nextLabel}
            >
              <FiChevronRight size={21} />
            </button>

          </div>

          {/* Pagination */}
          <div className="team-pagination ml-auto flex items-center justify-center gap-2" />

        </div>

      </div>

      {/* Swiper Custom Styling */}
      <style jsx global>{`
        .team-pagination .team-bullet {
          display: inline-block;
          width: 24px;
          height: 6px;
          border-radius: 999px;
          background: #dedbd7;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .team-pagination .team-bullet-active {
          width: 36px;
          background: #26382d;
        }

        .team-pagination .team-bullet:hover {
          background: #b7a6a9;
        }

        .team-swiper {
          padding-bottom: 5px;
        }

        @media (prefers-reduced-motion: reduce) {
          .team-pagination .team-bullet {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
