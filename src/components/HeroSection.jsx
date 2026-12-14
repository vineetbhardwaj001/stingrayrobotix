import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
import logoWhite from '../assets_pack/icons_svg/logo_stingray_white.svg';
import bgHull from '../assets_pack/backgrounds/01_underwater_ship_hull_bg.jpg';
import heroRov from '../assets_pack/images_transparent_png/01_hero_yellow_crawler_rov_transparent.png';
import { HERO_HOTSPOTS, HERO_STATS } from '../data/stingrayData';

export default function HeroSection({ onOpenSimulation, onOpenBrochure, onOpenContact }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const rovParallaxRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isSticky, setIsSticky] = useState(false);

  // Sticky frosted navbar observer
  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP entrance stagger
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-rov-entrance', {
        scale: 0.92,
        x: 40,
        opacity: 0,
        duration: 1.15,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Subtle mouse-driven subsea parallax
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (rovParallaxRef.current) {
        gsap.to(rovParallaxRef.current, {
          x: nx * 18,
          y: ny * 14,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          x: -nx * 14,
          y: -ny * 10,
          duration: 1.2,
          ease: 'power2.out',
        });
      }
    };
    el.addEventListener('mousemove', handleMove);
    return () => el.removeEventListener('mousemove', handleMove);
  }, []);

  // Underwater particulate & micro-bubble canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.7,
      vy: -(Math.random() * 0.45 + 0.15),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.12;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(145, 228, 244, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={heroRef} className="hero-section">
      {/* Underwater Ship Hull Background + Light Rays */}
      <div ref={bgParallaxRef} className="hero-bg-layer">
        <img src={bgHull} alt="Subsea Vessel Hull" className="hero-bg-img" />
        <div className="hero-light-ray" />
        <div className="hero-light-ray ray-2" />
        <div className="hero-bg-vignette" />
      </div>

      <canvas ref={canvasRef} className="hero-particles-canvas" />

      {/* Top Glassmorphic Pill Navbar */}
      <header className={`hero-navbar-wrap ${isSticky ? 'is-sticky' : ''}`}>
        <nav className="hero-navbar" aria-label="Main navigation">
          <a href="#home" className="brand-lockup brand-lockup-stacked">
            <img src={logoWhite} alt="Stingray Robotix" className="brand-logo-svg" />
            <span className="brand-wordmark-single">STINGRAY ROBOTIX</span>
          </a>

          <div className="nav-links">
            <a href="#home" className="nav-link active">
              Home
            </a>
            <a
              href="#features"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('features');
              }}
            >
              Features
            </a>
            <button type="button" className="nav-link" onClick={onOpenSimulation}>
              Simulation System
            </button>
            <button type="button" className="nav-link" onClick={onOpenBrochure}>
              Brochure
            </button>
          </div>

          <button type="button" className="nav-cta-btn" onClick={onOpenContact}>
            <span>Contact Us</span>
            <ArrowRight size={15} strokeWidth={2.5} />
          </button>
        </nav>
      </header>

      {/* Hero Split Content */}
      <div className="hero-main">
        {/* Left Headline + KPI Card */}
        <div className="hero-left">
          <div className="hero-eyebrow hero-stagger">
            <span className="eyebrow-dot" />
            <span>POWERING THE FUTURE OF UNDERWATER INNOVATION</span>
          </div>

          <h1 className="hero-title hero-stagger">
            <span className="hero-title-line">STINGRAY</span>
            <span className="hero-title-line">ROBOTIX</span>
          </h1>

          <p className="hero-subtitle hero-stagger">
            Cutting-edge R&amp;D in marine robotics, developing autonomous intelligent systems for
            underwater maintenance and inspection.
          </p>

          <div className="hero-kpi-box hero-stagger">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-kpi-item">
                <span className="hero-kpi-prefix">{stat.prefix}</span>
                <span className="hero-kpi-value">{stat.value}</span>
                <span className="hero-kpi-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Floating Crawler ROV + Interactive Callouts */}
        <div ref={rovParallaxRef} className="hero-rov-stage hero-rov-entrance">
          <div className="hero-rov-float">
            <img
              src={heroRov}
              alt="Stingray Robotix Yellow Autonomous Hull Crawler ROV"
              className="hero-rov-img"
            />

            {/* Crisp HUD Leader Lines + Dimension Bracket */}
            <svg className="hero-hud-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* 4 Vertical Thrusters leader */}
              <polyline
                points="36,15 44,21 49.5,27.5"
                fill="none"
                stroke={activeHotspot === 'thrusters' ? '#F4C81A' : 'rgba(255,255,255,0.75)'}
                strokeWidth="0.34"
              />
              {/* N52 Magnetic Tracks leader */}
              <polyline
                points="85,35 80,43 77,50"
                fill="none"
                stroke={activeHotspot === 'tracks' ? '#F4C81A' : 'rgba(255,255,255,0.75)'}
                strokeWidth="0.34"
              />
              {/* Stereoscopic Camera + Sonar leader */}
              <polyline
                points="20,78 23,71 25.5,65.5"
                fill="none"
                stroke={activeHotspot === 'camera' ? '#F4C81A' : 'rgba(255,255,255,0.75)'}
                strokeWidth="0.34"
              />

              {/* Isometric Dimension Bracket (690 x 540 mm) */}
              <line
                x1="58"
                y1="91"
                x2="92"
                y2="67"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="0.3"
              />
              <line
                x1="56.5"
                y1="89"
                x2="59.5"
                y2="93"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="0.3"
              />
              <line
                x1="90.5"
                y1="65"
                x2="93.5"
                y2="69"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="0.3"
              />
              <line
                x1="75"
                y1="79"
                x2="80"
                y2="85"
                stroke="rgba(255,255,255,0.58)"
                strokeWidth="0.28"
              />
            </svg>

            {/* Pulsing Pin Dots & Interactive Labels */}
            {HERO_HOTSPOTS.map((spot) => (
              <div key={spot.id}>
                <span
                  className="hero-pin-dot"
                  style={{ left: `${spot.pin.x}%`, top: `${spot.pin.y}%` }}
                />
                <button
                  type="button"
                  className={`hero-callout-btn ${activeHotspot === spot.id ? 'is-active' : ''}`}
                  style={{ left: `${spot.labelPos.x}%`, top: `${spot.labelPos.y}%` }}
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  onClick={() =>
                    setActiveHotspot((prev) => (prev === spot.id ? null : spot.id))
                  }
                >
                  <span className="hero-callout-title">{spot.label}</span>
                  {activeHotspot === spot.id && (
                    <div className="hero-callout-tooltip">{spot.detail}</div>
                  )}
                </button>
              </div>
            ))}

            {/* 690 x 540 mm Dimension Label */}
            <div className="hero-dimension-tag">
              <div>690 × 540 mm ·</div>
              <div>One-Man Portable</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Notch */}
      <button
        type="button"
        className="hero-scroll-notch"
        onClick={() => scrollToSection('features')}
      >
        <span>Scroll</span>
        <ArrowDown size={14} />
      </button>
    </section>
  );
}
