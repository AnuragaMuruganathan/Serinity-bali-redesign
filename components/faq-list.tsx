"use client";

import { Plus } from "lucide-react";
import { useEffect, useRef } from "react";

const faqs = [
  {
    id: "yoga-experience",
    question: "Do I need yoga experience?",
    answer: "Not at all. Beginner classes welcome first-timers, with mats, props and a short orientation provided.",
  },
  {
    id: "visitors",
    question: "Can I visit without staying here?",
    answer: "Yes. Yoga classes, Alkaline Restaurant and Yogi Spa are all open to visitors.",
  },
  {
    id: "breakfast",
    question: "Is breakfast included?",
    answer: "A vegan buffet breakfast is included with guesthouse bookings. Full Board adds lunch, dinner and unlimited yoga.",
  },
  {
    id: "beach",
    question: "How close is the beach?",
    answer: "Nelayan Beach is about 150 metres away, just a few minutes on foot.",
  },
];

export function FaqList() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const openFromHash = () => {
      const detail = document.getElementById(window.location.hash.slice(1));
      if (!(detail instanceof HTMLDetailsElement) || !container.contains(detail)) return;
      container.querySelectorAll("details").forEach((item) => {
        item.open = item === detail;
      });
      detail.scrollIntoView({ block: "start" });
    };

    const updateHash = (event: Event) => {
      const detail = event.target;
      if (!(detail instanceof HTMLDetailsElement)) return;
      const id = `faq-${detail.id.replace(/^faq-/, "")}`;
      if (detail.open) {
        window.history.replaceState(null, "", `#${id}`);
      } else if (window.location.hash === `#${id}`) {
        window.history.replaceState(null, "", "#faq");
      }
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    container.addEventListener("toggle", updateHash, true);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      container.removeEventListener("toggle", updateHash, true);
    };
  }, []);

  return (
    <div className="faq-list" ref={root}>
      {faqs.map((faq) => (
        <details className="faq-item" id={`faq-${faq.id}`} name="serenity-faq" key={faq.id} open={false}>
          <summary>
            <h3>{faq.question}</h3>
            <Plus size={22} aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
