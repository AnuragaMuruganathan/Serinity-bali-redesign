import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/responsive-image";
import { siteImages } from "@/lib/images";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media image-wrap" data-hero="0">
        <ResponsiveImage image={siteImages.hero} alt="Serenity Bali pool surrounded by tropical gardens" sizes="100vw" priority />
      </div>
      <div className="hero__bottom">
        <h1 id="hero-title" data-hero="2">Serenity</h1>
        <p data-hero="1">Eco stays, nine daily yoga classes and vibrant vegan food—150 metres from Nelayan Beach.</p>
        <a className="button button--lime" href="https://www.serenitybali.com/book-now" data-hero="1">
          Book your stay <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
