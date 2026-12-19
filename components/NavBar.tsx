"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

interface MenuOption {
  name: string;
  link: string;
}

export default function NavBar() {
  // Mobile menu states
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
        bg-gray-700/50
        px-2
        w-full
        justify-center
        [text-shadow:1px_1px_0_#000]
        overflow-auto
      "
    >
      {/* Mobile version (Hamburger style menu) */}
      <section className="MOBILE-MENU flex lg:hidden w-full py-2">
        {/* Renders the 3 horizontal lines for the closed Mobile menu */}
        <div
          className="HAMBURGER-ICON space-y-2 p-1"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-8 bg-gray-500"></span>
          <span className="block h-0.5 w-8 bg-gray-500"></span>
          <span className="block h-0.5 w-8 bg-gray-500"></span>
        </div>

        {/* Renders the options for the opened Mobile menu  */}
        <div className={mobileMenuOpen ? "showMenuNav" : "hideMenuNav"}>
          {/* Renders the X button on the top right section of the viewport to close the menu */}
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

          {/* Mobile menu links */}
          <div
            className="MENU-LINK-MOBILE-OPEN flex flex-col items-center justify-content min-h-[250px] max-h-[80%] space-y-1 text-2xl overflow-scroll scrollbar-thin"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Link className="w-full text-center p-5" href="/">
              Home
            </Link>
            <Link className="w-full text-center p-5" href="/compare">
              Compare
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
            <Link className="w-full text-center p-5" href="/galar">
              Gen VIII (Galar)
            </Link>
            <Link className="w-full text-center p-5" href="/paldea">
              Gen IX (Paldea)
            </Link>
          </div>
        </div>
      </section>

      {/* Desktop version (Dropdown menus) */}
      <div className="DESKTOP-MENU hidden lg:flex items-center w-full">
        <div className="space-x-5">
          <Link href="/" className="cursor-pointer hover:bg-gray-500 p-2">
            Home
          </Link>
          <Link
            href="/compare"
            className="cursor-pointer hover:bg-gray-500 p-2"
          >
            Compare
          </Link>

          {/* 1st dropdown menu - Gens I to III (Kanto to Hoenn) */}
          {renderDropdownMenu("Gens I-III", [
            { name: "Gen I (Kanto)", link: "/kanto" },
            { name: "Gen II (Johto)", link: "/johto" },
            { name: "Gen III (Hoenn)", link: "/hoenn" },
          ])}

          {/* 2nd dropdown menu - Gens IV to VI (Sinnoh to Kalos) */}
          {renderDropdownMenu("Gens IV-VI", [
            { name: "Gen IV (Sinnoh)", link: "/sinnoh" },
            { name: "Gen V (Unova)", link: "/unova" },
            { name: "Gen VI (Kalos)", link: "/kalos" },
          ])}

          {/* 3rd dropdown menu - Gens VII to IX (Alola to Paldea) */}
          {renderDropdownMenu("Gens VII-IX", [
            { name: "Gen VII (Alola)", link: "/alola" },
            { name: "Gen VIII (Galar)", link: "/galar" },
            { name: "Gen IX (Paldea)", link: "/paldea" },
          ])}
        </div>
      </div>
    </nav>
  );
}

// Render each dropdown menu for the top navigation bar on the Desktop version
function renderDropdownMenu(label: string, options: MenuOption[]) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="IconButton cursor-pointer hover:bg-gray-500 p-2"
          aria-label="Customise options"
        >
          {label}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="DropdownMenuContent flex flex-col bg-gray-700/50 px-2 py-3 rounded-bl-xl rounded-br-xl backdrop-blur-sm"
          sideOffset={5}
        >
          {options.map((option: MenuOption) => (
            <DropdownMenu.Item
              key={option.link}
              className="DropdownMenuItem hover:bg-gray-500 p-1 hover:rounded"
              asChild
            >
              <Link href={option.link}>{option.name}</Link>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
