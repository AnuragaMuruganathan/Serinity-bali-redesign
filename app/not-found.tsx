import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/generated/serenity-logo-f2b5ddd0.webp" width="80" height="80" alt="Serenity Eco Guesthouse and Yoga" />
      <h1>This page has wandered off.</h1>
      <p>Return to Serenity or find your way to our Canggu guesthouse.</p>
      <div className="button-row">
        <a className="button button--lime" href="/">Back to Serenity <ArrowRight size={17} aria-hidden="true" /></a>
        <a className="button button--ghost-light" href="/#contact">Contact us <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </main>
  );
}
