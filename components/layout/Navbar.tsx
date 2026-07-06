"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X, Phone, Mail } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/price-list", label: "Prices for services" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

// Desktop nav content height per Figma (logo: y 50 + h 83.8 = bottom 133.8px)
const DESKTOP_NAV_HEIGHT = 134;
const MOBILE_NAV_HEIGHT = 103;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const showSolidBackground = !isHome || scrolled;

  const floatOverHero = isHome && !showSolidBackground;

  return (
    <header
      className={`relative z-50 w-full transition-all duration-300 z-[20000] ${
        floatOverHero ? "nav-float" : ""
      } ${
        !isHome
          ? "md:rounded-bl-[79px] md:rounded-br-[79px] rounded-bl-[24px] rounded-br-[24px] -mt-5.25 md:mt-0  md:pb-15"
          : ""
      }`}
      style={{
        background: showSolidBackground ? "#1E0C06" : "none",
        boxShadow: !isHome ? "0px -8px 52px 0px #EEEEEE2B" : undefined,
        paddingBottom: isHome ? (showSolidBackground ? "50px" : "0") : undefined,
      }}
    >
      <style jsx>{`
        .nav-float {
          margin-bottom: -${MOBILE_NAV_HEIGHT}px;
        }
        @media (min-width: 768px) {
          .nav-float {
            margin-bottom: -${DESKTOP_NAV_HEIGHT}px;
          }
        }
      `}</style>
      
      {/* Desktop content */}
      <div className="hidden md:flex max-w-[1440px] mx-auto items-start justify-between pl-6 pr-6 lg:pl-[102px] lg:pr-[116px]">
        <Link href="/" className="mt-[50px] shrink-0 w-[130px] lg:w-[197px]">
          <Image
            src="/icons/logo.svg"
            alt="BioWood Logo"
            width={197}
            height={84}
            className="w-full h-auto"
          />
        </Link>

        <nav className="flex h-[24px] gap-4 lg:gap-[57px] mt-[73px] shrink-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-center transition-colors duration-200 whitespace-nowrap text-sm lg:text-[20px]"
              style={{
                height: "24px",
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                lineHeight: "100%",
                letterSpacing: "0%",
                color: pathname === link.href ? "#728BAD" : "#F5F5F5",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#E1764D")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  pathname === link.href ? "#728BAD" : "#F5F5F5")
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile content */}
      <div
        className="md:hidden relative mx-auto flex items-center justify-between px-6 z-[20000]"
        style={{
          width: "100%",
          height: "103px",
          background: isHome ? "transparent" : undefined,
        }}
      >
        <Link href="/" className="mt-[45px] mb-[22px]">
          <Image
            src="/icons/logo.svg"
            alt="BioWood Logo"
            width={85}
            height={36}
            style={{ width: "85px", height: "36px" }}
          />
        </Link>

        <button
          className="flex items-center justify-center mt-[57px] mb-[34px]"
          style={{ width: "23px", height: "23px" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <X size={23} color="#F1DED0" strokeWidth={3} />
          ) : (
            <Image src="/icons/menu.png" width={23} height={23} alt="menu" />
          )}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t bg-charcoal w-full px-7"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <nav className="flex flex-col py-4 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[20px] py-2 border-b text-white tracking-wide"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div
              className="flex items-center gap-2 pt-2"
              style={{ color: "#9F8578" }}
            >
              <Phone size={13} style={{ color: "#E1764D" }} />
              <span className="text-xs">+961 70 000 000</span>
            </div>
            <div
              className="flex items-center gap-2"
              style={{ color: "#9F8578" }}
            >
              <Mail size={13} style={{ color: "#E1764D" }} />
              <span className="text-xs">info@biowood.com</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
