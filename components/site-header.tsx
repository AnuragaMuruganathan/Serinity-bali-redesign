"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our story", href: "#about", id: "about" },
  { label: "Eco stay", href: "#stay", id: "stay" },
  { label: "Yoga", href: "#yoga", id: "yoga" },
  { label: "Eat & spa", href: "#nourish", id: "nourish" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const sectionIds = [...navigation.map((item) => item.id), "permaculture", "faq", "booking"];
const sectionActiveState: Record<string, string> = {
  permaculture: "",
  faq: "contact",
  booking: "contact",
};

export function SiteHeader() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(sectionActiveState[entry.target.id] ?? entry.target.id);
        });
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-header__inner container">
        <a className="brand" href="#home" aria-label="Serenity Bali home" onClick={() => setActive("home")} translate="no">
          <img src="/images/generated/serenity-logo-f2b5ddd0.webp" width="58" height="58" alt="Serenity Eco Guesthouse and Yoga" decoding="async" />
          <span className="brand__name">
            Serenity <span>Bali</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-book" href="https://www.serenitybali.com/book-now">
          Book now <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      <div className="mobile-nav-wrap">
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
