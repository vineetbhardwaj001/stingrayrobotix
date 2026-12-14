import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoBlack from '../assets_pack/icons_svg/logo_stingray_black.svg';
import manifoldImg from '../assets_pack/images_transparent_png/02_cavitation_4nozzle_manifold_transparent.png';
import { FEATURE_GRID_ITEMS, MARQUEE_TICKER_ITEMS } from '../data/stingrayData';

gsap.registerPlugin(ScrollTrigger);

export default function CavitationSection() {
  const sectionRef = useRef(null);
  const waveCanvasRef = useRef(null);
  const sprayCanvasRef = useRef(null);

  // Scroll-triggered count-up & staggered grid reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray('.js-count-up');
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-target') || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `+${Math.round(obj.val)}%`;
          },
        });
      });

      gsap.from('.cav-spec-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.cav-spec-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Acoustic / Biofouling Drag Waveform Canvas
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let phase = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle oscilloscope grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += w / 8) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += h / 4) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw dual acoustic harmonic waves
      const layers = [
        { amp: 0.34, freq: 0.045, speed: 0.045, color: '#E6482E', alpha: 0.92, width: 2.1 },
        { amp: 0.24, freq: 0.072, speed: -0.032, color: '#F4C81A', alpha: 0.45, width: 1.4 },
      ];

      layers.forEach((layer) => {
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const spike =
            Math.sin(x * layer.freq + phase * (layer.speed / 0.04)) *
            Math.cos(x * 0.017 - phase * 0.6);
          const y = h * 0.5 + spike * (h * layer.amp) * (0.35 + 0.65 * env);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer.color;
        ctx.globalAlpha = layer.alpha;
        ctx.lineWidth = layer.width;
        ctx.shadowColor = layer.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
      });

      phase += 0.08;
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Subtle High-Pressure Cavitation Micro-Bubble Spray under the 4 nozzles
  useEffect(() => {
    const canvas = sprayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);

    const nozzleX = [0.27, 0.39, 0.58, 0.71];
    const droplets = Array.from({ length: 76 }, (_, i) => {
      const nIdx = i % 4;
      return {
        nIdx,
        progress: Math.random(),
        spread: (Math.random() - 0.5) * 0.06,
        speed: 0.015 + Math.random() * 0.018,
        size: 1 + Math.random() * 2.1,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of droplets) {
        d.progress += d.speed;
        if (d.progress > 1) d.progress = 0;

        const originX = w * nozzleX[d.nIdx];
        const originY = h * 0.62;
        const x = originX + d.spread * w * d.progress * 1.4;
        const y = originY + d.progress * (h * 0.27);
        const alpha = (1 - d.progress) * 0.42;

        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(57, 211, 230, ${alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const marqueeText = MARQUEE_TICKER_ITEMS.join(' + ') + ' + ';

  return (
    <section id="features" ref={sectionRef} className="cavitation-section">
      {/* Top Infinite Yellow Ticker */}
      <div className="yellow-marquee-bar">
        <div className="yellow-marquee-track">
          <div className="yellow-marquee-group">{marqueeText.repeat(3)}</div>
          <div className="yellow-marquee-group" aria-hidden="true">
            {marqueeText.repeat(3)}
          </div>
        </div>
      </div>

      <div className="blueprint-frame">
        {/* Blueprint Top Header */}
        <div className="cav-header">
          <span className="crosshair" style={{ left: -6, bottom: -6, color: '#0f172a' }} />
          <span className="crosshair" style={{ right: -6, bottom: -6, color: '#0f172a' }} />

          <div className="cav-header-left">
            <div className="cav-brand">
              <img src={logoBlack} alt="Stingray Robotix" />
              <div className="cav-brand-text">
                <span>STINGRAY</span>
                <span>ROBOTIX</span>
              </div>
            </div>
            <div className="cav-module-title">
              <div>MODULE 04 //</div>
              <div>CAVITATION CLEANING &amp; PERFORMANCE SPECIFICATIONS</div>
            </div>
          </div>

          <div className="cav-status-pills">
            <span className="cav-pill">
              <span className="cav-pill-dot" />
              SYS_STATUS: ACTIVE
            </span>
            <span className="cav-pill">DEPLOYMENT: PORTABLE / VESSEL HULL</span>
            <span className="cav-pill">REV 4.2 // 2026</span>
            <span className="cav-pill">[48° 12&apos; N, 16° 22&apos; E]</span>
          </div>
        </div>

        {/* Split Panels: Biofouling Challenge vs Cavitation Module */}
        <div className="cav-split">
          <span className="crosshair" style={{ left: -6, bottom: -6, color: '#0f172a' }} />
          <span className="crosshair" style={{ right: -6, bottom: -6, color: '#0f172a' }} />

          {/* Left Dark Biofouling Card */}
          <article className="biofouling-card">
            <div className="bio-card-head">
              <h3>THE BIOFOULING CHALLENGE</h3>
              <span className="bio-badge">GLOBAL MARITIME THREAT // IMPACT REPORT</span>
            </div>

            <div className="bio-stats-row">
              <div>
                <div className="bio-stat-num js-count-up" data-target="25">
                  +25%
                </div>
                <div className="bio-stat-title">FUEL CONSUMPTION</div>
                <div className="bio-stat-sub">Excess Hull Drag &amp; Hydrodynamic Friction</div>
              </div>
              <div>
                <div className="bio-stat-num js-count-up" data-target="55">
                  +55%
                </div>
                <div className="bio-stat-title">GREENHOUSE GAS EMISSIONS</div>
                <div className="bio-stat-sub">Carbon Penalty &amp; Increased Propulsion Load</div>
              </div>
            </div>

            <div className="bio-bottom-grid">
              <div className="bio-bottom-copy">
                <h4>HUNDREDS OF BILLIONS LOST ANNUALLY ACROSS GLOBAL SHIPPING</h4>
                <p>
                  Traditional hull cleaning strips protective antifouling coatings, accelerating
                  degradation. Cavitation technology eradicates fouling with zero coating abrasion.
                </p>
              </div>
              <div className="waveform-box" title="Live Hydrodynamic Drag Acoustic Spectrum">
                <canvas ref={waveCanvasRef} className="waveform-canvas" />
              </div>
            </div>
          </article>

          {/* Right Light Cavitation Module Card */}
          <article className="cav-module-card">
            <div className="cav-module-top">
              <div>
                <h3>HIGH PRESSURE CAVITATION CLEANING MODULE</h3>
                <p>ZERO BRUSH ABRASION · PRESERVES HULL COATING</p>
              </div>
              <span className="cav-code-pill">SR-CAV-M04</span>
            </div>

            <div className="cav-manifold-stage">
              <canvas ref={sprayCanvasRef} className="cav-spray-canvas" />
              <img
                src={manifoldImg}
                alt="High Pressure 4-Nozzle Cavitation Manifold"
                className="cav-manifold-img"
              />

              {/* CAD Callout Labels */}
              <div className="cav-callout" style={{ left: '16%', top: '14%' }}>
                HIGH-PRESSURE INLET
              </div>
              <div className="cav-callout" style={{ left: '14%', top: '34%' }}>
                DUAL-ARM MANIFOLD
              </div>
              <div className="cav-callout" style={{ left: '6%', top: '65%', textAlign: 'right' }}>
                4x FLUID CAVITATION
                <br />
                NOZZLES
              </div>
              <div className="cav-callout" style={{ right: '4%', top: '66%' }}>
                MOUNTING
                <br />
                INTERFACE
              </div>
            </div>

            <div className="cav-module-bottom">
              <span className="cav-bar-pill">350 BAR NOMINAL</span>

              {/* Mini Manifold CAD Icon */}
              <svg width="78" height="36" viewBox="0 0 78 36" fill="none">
                <rect x="33" y="4" width="12" height="9" stroke="#64748B" strokeWidth="1" />
                <line x1="12" y1="16" x2="66" y2="16" stroke="#64748B" strokeWidth="1.2" />
                <rect x="14" y="16" width="6" height="11" stroke="#64748B" strokeWidth="1" />
                <rect x="29" y="16" width="6" height="11" stroke="#64748B" strokeWidth="1" />
                <rect x="43" y="16" width="6" height="11" stroke="#64748B" strokeWidth="1" />
                <rect x="58" y="16" width="6" height="11" stroke="#64748B" strokeWidth="1" />
                <line x1="10" y1="33" x2="68" y2="33" stroke="#94A3B8" strokeWidth="0.8" />
              </svg>
            </div>
          </article>
        </div>

        {/* 8-Card Technical Specification Matrix */}
        <div className="cav-spec-grid">
          {FEATURE_GRID_ITEMS.map((item) => (
            <div key={item.num} className="cav-spec-card">
              <span className="crosshair" style={{ right: -6, bottom: -6, color: '#0f172a' }} />
              <div className="cav-spec-top-row">
                <span className="cav-spec-num">{item.num}</span>
                <span className="cav-spec-tag">{item.tag}</span>
              </div>

              <div className="cav-spec-body">
                <div className="cav-spec-copy">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
                <img src={item.icon} alt={item.title} className="cav-spec-icon" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
