"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["/", "Home"],
  ["/#store", "Store"],
  ["/#shows", "Calendar"],
  ["/#watch", "Media"],
  ["/#album", "Secret Asian Man"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="in">
        <Link className="name" href="/">
          <Image src="/logo.webp" alt="" width={200} height={187} preload />
          Brian Kohatsu
        </Link>
        <button className="btn line" id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "open" : undefined} onClick={() => setOpen(false)}>
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link className="btn" href="/#book">
            Book Brian
          </Link>
        </nav>
      </div>
    </header>
  );
}
