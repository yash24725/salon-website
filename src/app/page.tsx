import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Brand, BeautySeal, Glimmer } from "@/components/brand";
import { BookingButton, BookingProvider } from "@/components/booking";
import { LocationCard } from "@/components/location-card";
import { SiteHeader } from "@/components/site-header";
import { salon, services } from "@/lib/salon";

const businessDetails = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: salon.name,
  telephone: salon.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: salon.street,
    addressLocality: salon.locality,
    addressRegion: "KwaZulu-Natal",
    postalCode: salon.postcode,
    addressCountry: "ZA",
  },
  sameAs: [salon.instagram],
};

export default function HomePage() {
  return (
    <BookingProvider>
      <a className="skip-link" href="#home">Skip to content</a>
      <SiteHeader />
      <main id="home">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--line">North Beach, Durban</p>
              <h1 id="hero-heading">Good hair.<br /><em>Great energy.</em></h1>
              <p className="hero-intro">Your neighbourhood spot for beautiful hair, thoughtful beauty treatments and a little time just for you.</p>
              <div className="hero-actions">
                <BookingButton className="button button--primary hero-booking">Book an appointment <ArrowUpRight size={18} aria-hidden="true" /></BookingButton>
                <a className="text-link" href="#services">Explore services <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <Image src="/images/sisters-hero.jpg" alt="Editorial portrait of a woman with glossy, softly styled curls" fill preload sizes="(min-width: 1376px) 610px, (min-width: 801px) 48vw, (min-width: 661px) 650px, 94vw" />
              </div>
              <span className="hero-sparkles" aria-hidden="true"><Glimmer /><Glimmer /></span>
              <BeautySeal />
            </div>
          </div>
        </section>

        <nav className="service-ribbon" aria-label="Services at a glance">
          <ul className="wrap ribbon-inner">
            {services.map(({ id, title }) => <li key={id}><a href={`#service-${id}`}><Glimmer width="13" height="13" />{title}</a></li>)}
          </ul>
        </nav>

        <section className="section services-section" id="services" aria-labelledby="services-heading">
          <div className="wrap">
            <div className="section-heading section-heading--centred">
              <p className="eyebrow section-kicker"><Glimmer width="11" height="11" /> The service menu <Glimmer width="11" height="11" /></p>
              <h2 id="services-heading">A little time <em>for you.</em></h2>
              <p>An everyday refresh or a little glam for something special.</p>
            </div>
            <div className="services-grid">
              {services.map(({ id, title, description, image, alt }, index) => (
                <article className="service-card" id={`service-${id}`} key={id}>
                  <div className="service-photo">
                    <Image src={image} alt={alt} sizes="(min-width: 1260px) 300px, (min-width: 931px) 24vw, (min-width: 521px) 46vw, 92vw" fill />
                    <span className="service-number" aria-hidden="true">0{index + 1}</span>
                  </div>
                  <div className="service-info">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <BookingButton className="service-action" service={id} aria-label={`Book ${title.toLowerCase()}`}>Book this service <ArrowUpRight size={16} aria-hidden="true" /></BookingButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-heading">
          <div className="wrap about-inner">
            <figure className="about-figure">
              <div className="about-photo">
                <Image src="/images/sisters-about.jpg" alt="Illustrative salon interior with a burgundy chair and an arched mirror" fill sizes="(min-width: 1270px) 570px, (min-width: 761px) 46vw, 91vw" />
              </div>
              <figcaption><Glimmer width="13" height="13" /> A little time well spent</figcaption>
            </figure>
            <div className="section-heading about-copy">
              <p className="eyebrow eyebrow--line">About Sisters</p>
              <h2 id="about-heading">A salon that<br /><em>feels like home.</em></h2>
              <p>We’re Sisters, a neighbourhood hair and beauty salon on O R Tambo Parade. From a quick thread to a slow, well-earned pedicure, we make time for the little things that help you feel like yourself.</p>
              <p>Whether it’s your first visit or your usual appointment, there’s a seat for you here.</p>
              <a className="button button--outline" href="#visit">Come visit us <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section visit-section" id="visit" aria-labelledby="visit-heading">
          <div className="wrap visit-inner">
            <div className="section-heading visit-copy">
              <p className="eyebrow eyebrow--line">Find us by the beach</p>
              <h2 id="visit-heading">See you in<br /><em>North Beach.</em></h2>
              <div className="visit-details">
                <div className="visit-detail">
                  <span className="detail-icon"><MapPin size={19} aria-hidden="true" /></span>
                  <div>
                    <h3>Visit the salon</h3>
                    <address>{salon.street}<br />{salon.locality}, {salon.postcode}</address>
                  </div>
                </div>
                <div className="visit-detail">
                  <span className="detail-icon"><Phone size={18} aria-hidden="true" /></span>
                  <div>
                    <h3>Give us a call</h3>
                    <a href={salon.phoneHref}>{salon.phone}</a>
                    <p>Call to check opening hours and availability.</p>
                  </div>
                </div>
              </div>
              <div className="visit-actions">
                <a className="button button--primary" href={salon.directions} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} aria-hidden="true" /></a>
                <BookingButton className="text-link">Book a visit <ArrowRight size={16} aria-hidden="true" /></BookingButton>
              </div>
            </div>
            <LocationCard />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-main">
            <div className="footer-brand"><Brand /><p>Hair and beauty on Durban’s beachfront.</p></div>
            <nav className="footer-column" aria-label="Footer navigation">
              <h2>Explore</h2>
              <a href="#services">Services</a>
              <a href="#about">About Sisters</a>
              <a href="#visit">Visit us</a>
            </nav>
            <div className="footer-column">
              <h2>Say hello</h2>
              <a href={salon.phoneHref}><Phone size={15} aria-hidden="true" />{salon.phone}</a>
              <a href={salon.instagram} target="_blank" rel="noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".9" fill="currentColor" stroke="none" /></svg>
                Instagram <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="footer-action"><BookingButton className="button button--light">Book a visit <ArrowUpRight size={17} aria-hidden="true" /></BookingButton></div>
          </div>
          <div className="footer-bottom"><p>© {new Date().getFullYear()} {salon.name}</p><p><Glimmer width="10" height="10" /> North Beach, Durban</p></div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessDetails).replace(/</g, "\\u003c") }} />
    </BookingProvider>
  );
}
