import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle } from 'lucide-react';
import logoWhite from '../assets_pack/icons_svg/logo_stingray_white.svg';
import workingRov from '../assets_pack/images_transparent_png/04_working_class_deepsea_rov_transparent.png';

gsap.registerPlugin(ScrollTrigger);

export default function RndFooterSection({ onOpenContact }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rnd-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.rnd-stage',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueePhrase = 'REACH OUT TO US   '.repeat(5);

  return (
    <section id="rnd" ref={sectionRef} className="rnd-section">
      {/* Sub-navigation Header */}
      <div className="rnd-header">
        <div className="brand-lockup brand-lockup-stacked">
          <img src={logoWhite} alt="Stingray Robotix" className="brand-logo-svg" />
          <span className="brand-wordmark-single">STINGRAY ROBOTIX</span>
        </div>

        <nav className="rnd-nav-links" aria-label="R&D links">
          <a href="#architecture">ROV SYSTEMS</a>
          <a href="#rnd">DEEP-SEA R&amp;D</a>
          <a
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact('recruitment');
            }}
          >
            RECRUITMENT
          </a>
        </nav>

        <div className="rnd-coords">SAHARANPUR, IN [29.96° N, 77.55° E]</div>
      </div>

      {/* Top Hazard Stripe Divider */}
      <div className="hazard-strip">
        <span className="hazard-strip-badge">STINGRAY ROBOTIX // ROV-01 // DEEP SEA R&amp;D</span>
      </div>

      {/* Next Frontier Deep-Sea R&D Stage */}
      <div className="rnd-stage">
        <div className="rnd-radar-bg">
          <div className="radar-circle left" />
          <div className="radar-circle right" />
        </div>

        <div className="rnd-left rnd-reveal">
          <span className="rnd-eyebrow">NEXT FRONTIER // DEEP-SEA R&amp;D</span>
          <h2 className="rnd-title">
            JOIN US TO BUILD INDIA&apos;S FIRST
            <span className="rnd-title-yellow">WORKING CLASS ROV!</span>
          </h2>
          <p className="rnd-desc">
            Building indigenous autonomous underwater robotics from Saharanpur, India.
          </p>

          <div className="rnd-cta-row">
            <button
              type="button"
              className="btn-rnd-primary"
              onClick={() => onOpenContact('recruitment')}
            >
              <span>Join the R&amp;D Team</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>

            <a
              href="https://wa.me/917830008191?text=Hi%20Stingray%20Robotix%2C%20I%20would%20like%20to%20connect%20regarding%20your%20ROV%20systems."
              target="_blank"
              rel="noreferrer"
              className="btn-rnd-whatsapp"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        <div className="rnd-right rnd-reveal">
          <div className="rnd-rov-wrap">
            <div className="rnd-headlight-glow" />
            <img
              src={workingRov}
              alt="Stingray Robotix Working Class Deep-Sea ROV"
              className="rnd-rov-img"
            />
          </div>
        </div>
      </div>

      {/* Bottom Hazard Stripe Divider */}
      <div className="hazard-strip" style={{ justifyContent: 'flex-start' }} />

      {/* Kinetic Yellow "REACH OUT TO US" Marquee Footer */}
      <div className="kinetic-footer-band">
        <div className="kinetic-marquee-row dir-left">
          <span className="kinetic-text-item">{marqueePhrase}</span>
          <span className="kinetic-text-item" aria-hidden="true">
            {marqueePhrase}
          </span>
        </div>

        <div className="kinetic-marquee-row dir-right">
          <span className="kinetic-text-item is-outline">{marqueePhrase}</span>
          <span className="kinetic-text-item is-outline" aria-hidden="true">
            {marqueePhrase}
          </span>
        </div>

        <div className="kinetic-marquee-row dir-left">
          <span className="kinetic-text-item">{marqueePhrase}</span>
          <span className="kinetic-text-item" aria-hidden="true">
            {marqueePhrase}
          </span>
        </div>

        <div className="kinetic-marquee-row dir-right">
          <span className="kinetic-text-item is-outline">{marqueePhrase}</span>
          <span className="kinetic-text-item is-outline" aria-hidden="true">
            {marqueePhrase}
          </span>
        </div>

        <a
          href="https://wa.me/917830008191?text=Hello%20Stingray%20Robotix%20Team!"
          target="_blank"
          rel="noreferrer"
          className="kinetic-whatsapp-float"
        >
          <span>Chat on WhatsApp · +91 7830008191</span>
          <ArrowRight size={17} strokeWidth={2.5} />
        </a>
      </div>

      {/* Dark Corporate Legal Footer */}
      <footer className="legal-footer">
        <div className="legal-footer-row">
          <span>
            STINGRAY ROBOTIX PVT. LTD. | office@stingrayrobotix.com | +91 7830008191 | I-2 Radha
            Swami Colony, Near Madho Nagar, Saharanpur-247001, UP | CIN: U46593UP2024PTC202057 |
            GSTIN: 09ABNCS3691L1ZH |{' '}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#F4C81A', textDecoration: 'underline' }}
            >
              LinkedIn
            </a>
          </span>
        </div>
        <div className="legal-footer-meta">
          <span>AWWWARDS HARDWARE FOOTER // 2026</span>
          <span>MADE IN INDIA // SAHARANPUR, UP</span>
        </div>
      </footer>
    </section>
  );
}
