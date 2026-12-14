"use client";

import { useState } from "react";

import Logo from "@/components/assets/Logo";

export default function Header() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="px-3 pt-3 pb-4 sm:pt-4 lg:px-4 lg:pt-5">
      <header
        className={`flex items-center justify-between sm:px-6 px-4 py-2.5 rounded-sm
        ${isHovered ? "backdrop-blur-sm text-black duration-1000 bg-accent" : null} `}
      >
        <FlexLeft isHovered={isHovered} />
        <Navigation
          hoveredNav={isHovered}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        />
        <FlexRight isHovered={isHovered} />
      </header>
    </div>
  );
}

function FlexLeft({ isHovered }: { isHovered: boolean }) {
  return (
    <a className="">
      <Logo isHovered={isHovered} />
    </a>
  );
}

function Navigation({
  hoveredNav,
  onMouseEnter,
  onMouseLeave,
}: {
  hoveredNav: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <nav onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <a
        className={`
        ${hoveredNav ? "underline underline-offset-4" : null}
        `}
        href="#"
      >
        What&apos;s in the page?
      </a>
    </nav>
  );
}

function FlexRight({ isHovered }: { isHovered: boolean }) {
  const button = "px-4 py-2 rounded-full bg-accent"
  return (
    <div className="flex gap-2 font-unbounded">
      <a href="#" className={`${button}`}>
        Get Resume
      </a>
    </div>
  );
}
