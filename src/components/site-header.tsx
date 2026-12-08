"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState, type KeyboardEvent } from "react";
import { BookingButton } from "./booking";
import { Brand } from "./brand";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Visit us", href: "#visit" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#service-")) setActive("#services");
      else setActive(links.some(({ href }) => href === hash) ? hash : "#home");
    };
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      document.getElementById("menu-toggle")?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={onKeyDown}>
      <div className="wrap header-inner">
        <div onClick={() => setMenuOpen(false)}><Brand /></div>
        <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link" aria-current={href === active ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <BookingButton className="button button--primary header-booking">Book a visit <ArrowUpRight size={16} aria-hidden="true" /></BookingButton>
          <button id="menu-toggle" type="button" className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}
