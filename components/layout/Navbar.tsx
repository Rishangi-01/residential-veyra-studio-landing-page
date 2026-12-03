"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownRight, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { navbarData } from "../../data";

const navigation = navbarData.navigation;

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("");

  const currentPath = pathname.replace(/\/+$/, "") || "/";

  // Detect active section using IntersectionObserver
  useEffect(() => {
    const sectionLinks = navigation.filter((item) => item.href.startsWith("#"));

    if (!sectionLinks.length) return;

    const sections = sectionLinks
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(`#${visibleSections[0].target.id}`);
        }
      },
      {
        root: null,
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Smooth scrolling for same-page section links
  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // Close mobile menu and dropdown
    setMobileOpen(false);
    setActiveDropdown(null);

    // Unlock body scrolling immediately
    document.body.style.overflow = "";

    // Allow normal navigation for page links
    if (!href.startsWith("#")) return;

    const target = document.getElementById(href.substring(1));

    if (!target) return;

    e.preventDefault();

    setActiveSection(href);

    // Wait for mobile menu closing animation
    setTimeout(
      () => {
        const header = document.querySelector("header");
        const headerHeight = header?.offsetHeight || 90;

        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        window.history.replaceState(null, "", href);
      },
      mobileOpen ? 350 : 0,
    );
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isItemActive = (item: (typeof navigation)[number]) => {
    if (item.href.startsWith("#")) {
      return activeSection === item.href;
    }

    return (
      currentPath === item.href ||
      (item.href !== "/" && currentPath.startsWith(`${item.href}/`)) ||
      item.submenu?.some(
        (subItem) =>
          currentPath === subItem.href ||
          currentPath.startsWith(`${subItem.href}/`),
      )
    );
  };

  return (
    <motion.header
      initial={{ y: -35, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-[100] w-full border-b border-black/[0.06] bg-white/95 shadow-sm backdrop-blur-md"
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[86px] max-w-[1600px] items-center justify-between gap-6 py-3 lg:min-h-[90px] px-6 sm:px-10 lg:px-10 xl:px-12"
      >
        {/* LOGO */}
        <Link
          href="/"
          aria-label="Veyra Studio home"
          className="group flex shrink-0 items-center"
        >
          <motion.div
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            <Image
              src={navbarData.logo}
              alt="Veyra Studio — Architecture, Interiors, Design"
              width={300}
              height={68}
              className="h-auto w-[220px] object-contain sm:w-[245px] lg:w-[280px]"
            />
          </motion.div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-9">
          {navigation.map((item) => {
            const isActive = isItemActive(item);

            return (
              <div
                key={item.label}
                className="relative flex h-12 items-center"
                onMouseEnter={() =>
                  item.submenu && setActiveDropdown(item.label)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  onClick={(e) => handleSectionClick(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  aria-haspopup={item.submenu ? "true" : undefined}
                  aria-expanded={
                    item.submenu ? activeDropdown === item.label : undefined
                  }
                  className={`group relative flex items-center gap-1.5 whitespace-nowrap py-3 text-[15px] font-medium transition-colors duration-300 xl:text-[17px] ${
                    isActive
                      ? "text-[#26382D]"
                      : "text-[#202020] hover:text-[#26382D]"
                  }`}
                >
                  {item.label}

                  {item.submenu && (
                    <motion.span
                      animate={{
                        rotate: activeDropdown === item.label ? 180 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown size={16} strokeWidth={1.7} />
                    </motion.span>
                  )}

                  <motion.span
                    className="absolute bottom-1 left-0 h-[2px] bg-[#26382D]"
                    animate={{
                      width: isActive ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>

                {/* DESKTOP DROPDOWN */}
                <AnimatePresence>
                  {item.submenu && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="absolute left-1/2 top-full w-[260px] -translate-x-1/2 border-t-2 border-[#26382D] bg-white p-2 shadow-[0_16px_50px_rgba(0,0,0,0.12)]"
                    >
                      {item.submenu.map((subItem, index) => (
                        <motion.div
                          key={subItem.label}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.045 }}
                        >
                          <Link
                            href={subItem.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group flex items-center justify-between px-4 py-3 text-sm text-neutral-700 transition-colors hover:bg-[#26382D]/[0.05] hover:text-[#26382D]"
                          >
                            {subItem.label}
                            <ArrowDownRight
                              size={16}
                              className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100"
                            />
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* DESKTOP QUOTE BUTTON */}
        <div className="hidden shrink-0 items-center border-l border-neutral-200 pl-5 lg:flex xl:pl-8">
          <Link href={navbarData.quoteButton.href}>
            <motion.span
              whileHover="hover"
              initial="rest"
              animate="rest"
              className="group relative flex h-[54px] min-w-[190px] items-center justify-between gap-5 overflow-hidden bg-[#26382D] px-6 text-[16px] font-medium text-white xl:min-w-[230px] xl:px-9 xl:text-[18px]"
            >
              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: 4 },
                }}
                className="relative z-10"
              >
                {navbarData.quoteButton.label}
              </motion.span>

              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: 6 },
                }}
                transition={{ duration: 0.25 }}
                className="relative z-10"
              >
                <ArrowRight size={25} strokeWidth={1.5} />
              </motion.span>

              <motion.span
                variants={{
                  rest: { x: "-101%" },
                  hover: { x: 0 },
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 bg-[#2f6343]"
              />
            </motion.span>
          </Link>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-neutral-200 text-[#26382D] transition-colors hover:bg-[#26382D] hover:text-white lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-neutral-100 bg-white shadow-xl lg:hidden"
          >
            <div className="max-h-[calc(100dvh-90px)] overflow-y-auto px-5 pb-6 pt-3 sm:px-8">
              {navigation.map((item, index) => {
                const isActive = isItemActive(item);

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                    className="border-b border-neutral-100"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={(e) => handleSectionClick(e, item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex-1 py-4 text-base font-medium transition-colors ${
                          isActive
                            ? "text-[#26382D]"
                            : "text-neutral-800 hover:text-[#26382D]"
                        }`}
                      >
                        {item.label}
                      </Link>

                      {item.submenu && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={activeDropdown === item.label}
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === item.label ? null : item.label,
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center text-[#26382D]"
                        >
                          <motion.span
                            animate={{
                              rotate: activeDropdown === item.label ? 180 : 0,
                            }}
                          >
                            <ChevronDown size={19} />
                          </motion.span>
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.submenu && activeDropdown === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mb-3 ml-3 border-l-2 border-[#26382D]/20 pl-4">
                            {item.submenu.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setActiveDropdown(null);
                                }}
                                className="flex items-center justify-between py-3 text-sm text-neutral-600 transition-colors hover:text-[#26382D]"
                              >
                                {subItem.label}
                                <ArrowRight size={15} />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              <Link
                href={navbarData.quoteButton.href}
                onClick={() => setMobileOpen(false)}
                className="mt-5 flex items-center justify-between bg-[#26382D] px-5 py-4 text-white transition-colors hover:bg-[#2f6343]"
              >
                <span className="font-medium">
                  {navbarData.quoteButton.label}
                </span>
                <ArrowRight size={22} />
              </Link>

              <p className="mt-5 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                {navbarData.mobileTagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
