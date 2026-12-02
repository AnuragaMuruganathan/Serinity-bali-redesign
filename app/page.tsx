import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BedDouble,
  Check,
  Clock,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Sprout,
  Users,
  Utensils,
} from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { Hero } from "@/components/hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { siteImages } from "@/lib/images";

const bookingUrl = "https://www.serenitybali.com/book-now";
const whatsappUrl = "https://api.whatsapp.com/send/?phone=%2B628113888472&text=Hi+Serenity%2C+I%27d+like+to&type=phone_number&app_absent=0";
const fullBoardPrice = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "IDR",
  currencyDisplay: "code",
  maximumFractionDigits: 0,
}).format(680000);

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />

        <section className="story section" id="about" aria-labelledby="story-title">
          <div className="container story__layout">
            <Reveal className="story__visual image-wrap" variant="shutter">
              <ResponsiveImage image={siteImages.story} alt="The Serenity Bali family and team gathered in the garden" sizes="(max-width: 700px) calc(100vw - 10px), 55vw" />
            </Reveal>
            <Reveal className="story__content" delay={0.08}>
              <h2 id="story-title">A family home since 1999.</h2>
              <p>Daniel and Yatna opened their family home to mindful travellers. Their family still welcomes every guest today.</p>
              <blockquote>“Wherever you go, make it better than what it was.”</blockquote>
              <ul className="inline-values" aria-label="Our values">
                <li><Check size={16} aria-hidden="true" /> Smoke-free</li>
                <li><Check size={16} aria-hidden="true" /> Alcohol-free</li>
                <li><Check size={16} aria-hidden="true" /> Low-plastic</li>
              </ul>
              <a className="text-link text-link--light" href="https://www.serenitybali.com/our-story">Read our story <ArrowRight size={17} aria-hidden="true" /></a>
              <div className="story__award"><strong>Top 10%</strong><span className="story__award-divider" aria-hidden="true">|</span><span>Tripadvisor Travellers’ Choice 2026</span></div>
            </Reveal>
          </div>
        </section>

        <section className="stay section" id="stay" aria-labelledby="stay-title">
          <div className="container stay__layout">
            <Reveal className="section-heading section-heading--split">
              <h2 id="stay-title">Stay close to nature.</h2>
              <div className="stay__intro"><span className="stay__divider" aria-hidden="true">|</span><Leaf size={30} strokeWidth={1.4} aria-hidden="true" /><p>Bamboo, natural wood and thoughtful essentials for every kind of traveller.</p></div>
            </Reveal>
            <div className="stay__rooms">
              <Reveal className="stay-card">
                <div className="stay-card__image image-wrap"><ResponsiveImage image={siteImages.stay} alt="Light-filled bamboo room at Serenity Guesthouse" sizes="(max-width: 700px) calc(100vw - 10px), 54vw" /></div>
                <div className="stay-card__body"><h3>Serenity Guesthouse</h3><p>15 crafted rooms with private bathrooms and vegan breakfast.</p><a className="text-link text-link--light" href="https://www.serenitybali.com/guesthouse">Rooms & rates <ArrowRight size={17} aria-hidden="true" /></a></div>
              </Reveal>
              <Reveal className="stay-card stay-card--hostel" delay={0.07}>
                <div className="stay-card__image image-wrap"><ResponsiveImage image={siteImages.hostel} alt="Cosy bamboo single room at Sadhana House" sizes="(max-width: 700px) calc(100vw - 10px), 42vw" /></div>
                <div className="stay-card__body"><h3>Sadhana House</h3><p>Fan-cooled singles and dorms for solo travellers and yogis.</p><a className="text-link text-link--light" href="https://www.serenitybali.com/sadhanahouse">Explore the eco-hostel <ArrowRight size={17} aria-hidden="true" /></a></div>
              </Reveal>
            </div>
            <Reveal className="package-card" delay={0.12}>
              <div className="package-card__title"><Leaf size={32} strokeWidth={1.4} aria-hidden="true" /><h3>Full board, fully present.</h3></div>
              <span className="package-card__divider" aria-hidden="true">|</span>
              <div className="package-card__price"><strong>{fullBoardPrice}</strong><span>per person / day</span></div>
              <span className="package-card__divider" aria-hidden="true">|</span>
              <ul><li><Utensils size={23} aria-hidden="true" />Three vegan buffets</li><li><Leaf size={23} aria-hidden="true" />Unlimited daily yoga</li><li><BedDouble size={23} aria-hidden="true" />Add to any room</li></ul>
              <a className="button button--lime" href={bookingUrl}>Check availability <ArrowRight size={17} aria-hidden="true" /></a>
            </Reveal>
          </div>
        </section>

        <section className="yoga section" id="yoga" aria-labelledby="yoga-title">
          <div className="container yoga__grid">
            <Reveal className="yoga__content">
              <h2 id="yoga-title">Nine classes, every day.</h2>
              <p>Five studios, experienced teachers and a genuine welcome for every level.</p>
              <ul className="yoga__facts"><li><Sprout size={30} strokeWidth={1.4} aria-hidden="true" /><span>Beginner-friendly mornings</span></li><li><Package size={30} strokeWidth={1.4} aria-hidden="true" /><span>Mats and props included</span></li><li><Users size={30} strokeWidth={1.4} aria-hidden="true" /><span>Drop-ins, passes and private sessions</span></li></ul>
              <div className="button-row"><a className="button button--lime" href="https://www.serenitybali.com/yoga-schedule">View yoga schedule <ArrowRight size={17} aria-hidden="true" /></a><a className="button button--ghost-light" href="https://www.serenitybali.com/yoga-packages">Class packages <ArrowRight size={17} aria-hidden="true" /></a></div>
            </Reveal>
            <Reveal className="yoga__visual image-wrap" variant="slide"><ResponsiveImage image={siteImages.yoga} alt="A peaceful group yoga and meditation class at Serenity" sizes="(max-width: 700px) calc(100vw - 10px), 55vw" /></Reveal>
          </div>
        </section>

        <section className="nourish section" id="nourish" aria-labelledby="nourish-title">
          <div className="container nourish__layout">
            <Reveal className="nourish__heading"><h2 id="nourish-title">Eat well. Rest deeply.</h2></Reveal>
            <Reveal className="nourish-item nourish-item--food" variant="shutter">
              <div className="nourish-item__image image-wrap"><ResponsiveImage image={siteImages.food} alt="A colourful spread of plant-based dishes at Alkaline Restaurant" sizes="(max-width: 700px) calc(100vw - 10px), 60vw" /></div>
              <div className="nourish-item__body"><h3>Alkaline Restaurant</h3><p>Garden-led, 100% plant-based food without refined sugar, MSG or preservatives.</p><div className="nourish-item__meta"><span><Clock size={17} aria-hidden="true" /> Daily, 7 am–10 pm</span><span><Utensils size={17} aria-hidden="true" /> Raw & gluten-free choices</span></div><a className="text-link text-link--light" href="https://www.serenitybali.com/main-menu">Explore the menu <ArrowRight size={17} aria-hidden="true" /></a></div>
            </Reveal>
            <Reveal className="nourish-item nourish-item--spa" delay={0.08} variant="shutter">
              <div className="nourish-item__image image-wrap"><ResponsiveImage image={siteImages.spa} alt="A relaxing traditional massage at Yogi Spa" sizes="(max-width: 700px) calc(100vw - 10px), 40vw" /></div>
              <div className="nourish-item__body"><h3>Yogi Spa</h3><p>Balinese massage, healing therapies and organic rituals.</p><div className="nourish-item__meta"><span><Clock size={17} aria-hidden="true" /> Daily, 8 am–8 pm</span><span><Leaf size={17} aria-hidden="true" /> Four-hand massage</span></div><a className="text-link text-link--light" href="https://www.serenitybali.com/spa-price-list">Treatments & prices <ArrowRight size={17} aria-hidden="true" /></a></div>
            </Reveal>
          </div>
        </section>

        <section className="earth section" id="permaculture" aria-labelledby="earth-title">
          <div className="container earth__grid">
            <div className="earth__image image-wrap"><ResponsiveImage image={siteImages.garden} alt="Tropical permaculture gardens surrounding Serenity Bali" sizes="(max-width: 700px) calc(100vw - 10px), 58vw" /></div>
            <Reveal className="earth__content"><Sprout size={34} strokeWidth={1.4} aria-hidden="true" /><h2 id="earth-title">The menu begins in the soil.</h2><p>Former rice fields now thrive as a chemical-free garden nourishing our kitchen and community.</p><ul className="earth__list"><li><Check size={17} aria-hidden="true" /> On-site composting</li><li><Check size={17} aria-hidden="true" /> Grey-water system</li><li><Check size={17} aria-hidden="true" /> Natural pest control</li><li><Check size={17} aria-hidden="true" /> Guest garden tours</li></ul><a className="text-link text-link--light" href="https://www.serenitybali.com/eco-friendly-permaculture">Explore the garden <ArrowRight size={17} aria-hidden="true" /></a></Reveal>
          </div>
        </section>

        <section className="closing section" id="contact" aria-labelledby="contact-title">
          <div className="closing__contact">
            <Reveal className="closing__map" variant="slide"><iframe title="Map showing Serenity Eco Guesthouse and Yoga in Canggu, Bali" src="https://www.google.com/maps?q=Serenity%20Eco%20Guesthouse%20and%20Yoga%20Canggu%20Bali&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></Reveal>
          <Reveal className="contact__content" delay={0.08}><h2 id="contact-title">150 metres from the sea.</h2><p>Find us on Jalan Nelayan, a few minutes from the beach and Canggu’s coastal cafés.</p><address className="contact__list"><a href="https://www.google.com/maps/search/?api=1&query=Serenity+Eco+Guesthouse+and+Yoga+Canggu+Bali" target="_blank" rel="noreferrer"><MapPin size={21} aria-hidden="true" /><span>Jl. Nelayan, Banjar Canggu<br />Kuta Utara, Badung, Bali 80361</span></a></address><div className="button-row"><a className="button button--lime" href="https://www.google.com/maps/dir/?api=1&destination=Serenity+Eco+Guesthouse+and+Yoga+Canggu+Bali" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} aria-hidden="true" /></a><a className="text-link text-link--light" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp us <MessageCircle size={17} aria-hidden="true" /></a></div></Reveal>
          </div>
          <article className="closing__faq" id="faq" aria-labelledby="faq-title">
            <Reveal className="closing__faq-inner"><h2 id="faq-title">Before you arrive.</h2><p>Everything you need for an easy, mindful stay.</p><FaqList /><a className="text-link text-link--light" href="https://www.serenitybali.com/faq">View all FAQs <ArrowRight size={17} aria-hidden="true" /></a><address className="faq-contact-links"><a href="tel:+623618469251"><Phone size={20} aria-hidden="true" /><span>+62 361 846 9251</span></a><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span>+62 811 3888 472</span></a><a href="mailto:info@serenitybali.com"><Mail size={20} aria-hidden="true" /><span>info@serenitybali.com</span></a></address></Reveal>
          </article>
          <aside className="closing__side" id="booking" aria-labelledby="booking-title">
            <Reveal className="booking-cta__image image-wrap" variant="shutter"><ResponsiveImage image={siteImages.welcome} alt="The Serenity Bali team welcoming guests" sizes="(max-width: 700px) 100vw, 36vw" /></Reveal>
            <Reveal className="booking-cta__content"><h2 id="booking-title">Come home to Serenity.</h2><p>Book direct for the best available rates and offers.</p><div className="button-row"><a className="button button--dark" href={bookingUrl}>Book your stay <ArrowRight size={18} aria-hidden="true" /></a><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Ask us anything <MessageCircle size={17} aria-hidden="true" /></a></div></Reveal>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer__grid">
          <a className="brand brand--footer" href="#home" aria-label="Back to Serenity Bali home" translate="no"><img src="/images/generated/serenity-logo-f2b5ddd0.webp" width="48" height="48" alt="Serenity Eco Guesthouse and Yoga" loading="lazy" decoding="async" /><span className="brand__name">Serenity <span>Bali</span></span></a>
          <nav className="footer__links" aria-label="Footer navigation"><a href="#about">Our story</a><a href="#stay">Eco stays</a><a href="#yoga">Daily yoga</a><a href="#nourish">Restaurant & spa</a><a href="https://www.serenitybali.com/promo">Offers</a><a href="https://www.serenitybali.com/blog">Blog</a><a href="#faq">FAQs</a><a href="https://www.serenitybali.com/terms-conditions">Terms</a></nav>
          <a className="text-link text-link--light" href="mailto:info@serenitybali.com">info@serenitybali.com <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="container footer__bottom"><span>© 2026 Serenity Bali. Prices carry a 3% Social Welfare Charge.</span><div className="footer__socials" aria-label="Social media"><a href="https://www.instagram.com/serenitybali/" target="_blank" rel="noreferrer" aria-label="Serenity Bali on Instagram">Instagram</a><a href="https://www.facebook.com/serenityyogabali/" target="_blank" rel="noreferrer" aria-label="Serenity Bali on Facebook">Facebook</a><a href="https://www.youtube.com/@Serenitybali" target="_blank" rel="noreferrer" aria-label="Serenity Bali on YouTube">YouTube</a><a href="https://www.linkedin.com/company/3514368" target="_blank" rel="noreferrer" aria-label="Serenity Bali on LinkedIn">LinkedIn</a></div><a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a></div>
      </footer>
    </>
  );
}
