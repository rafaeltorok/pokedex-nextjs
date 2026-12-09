"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevents background page scrolling while the Mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  });

  return (
    <nav
      aria-label="Navigation bar"
      className="
        flex gap-2
        font-bold
        bg-gray-700
        w-full
        justify-center
        p-2
        [text-shadow:1px_1px_0_#000]
        overflow-auto
      "
    >
      <section className="MOBILE-MENU flex lg:hidden w-full">
        <div
          className="HAMBURGER-ICON space-y-2 p-1"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-8 bg-gray-500"></span>
          <span className="block h-0.5 w-8 bg-gray-500"></span>
          <span className="block h-0.5 w-8 bg-gray-500"></span>
        </div>

        <div className={mobileMenuOpen ? "showMenuNav" : "hideMenuNav"}>
          <div
            className="CROSS-ICON absolute top-0 right-0 px-8 py-8"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg
              className="h-8 w-8 text-gray-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>

          <div
            className="MENU-LINK-MOBILE-OPEN flex flex-col items-center justify-content min-h-[250px] w-full space-y-1 text-2xl overflow-auto"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Link className="w-full text-center p-5" href="/">
              Home
            </Link>
            <Link className="w-full text-center p-5" href="/kanto">
              Gen I (Kanto)
            </Link>
            <Link className="w-full text-center p-5" href="/johto">
              Gen II (Johto)
            </Link>
            <Link className="w-full text-center p-5" href="/hoenn">
              Gen III (Hoenn)
            </Link>
            <Link className="w-full text-center p-5" href="/sinnoh">
              Gen IV (Sinnoh)
            </Link>
            <Link className="w-full text-center p-5" href="/unova">
              Gen V (Unova)
            </Link>
            <Link className="w-full text-center p-5" href="/kalos">
              Gen VI (Kalos)
            </Link>
            <Link className="w-full text-center p-5" href="/alola">
              Gen VII (Alola)
            </Link>
          </div>
        </div>
      </section>

      <div className="DESKTOP-MENU hidden lg:flex items-center w-full">
        <div className="space-x-8">
          <Link href="/">Home</Link>
          <Link href="/kanto">Gen I (Kanto)</Link>
          <Link href="/johto">Gen II (Johto)</Link>
          <Link href="/hoenn">Gen III (Hoenn)</Link>
          <Link href="/sinnoh">Gen IV (Sinnoh)</Link>
          <Link href="/unova">Gen V (Unova)</Link>
          <Link href="/kalos">Gen VI (Kalos)</Link>
          <Link href="/alola">Gen VII (Alola)</Link>
        </div>
      </div>
    </nav>
  );
}
