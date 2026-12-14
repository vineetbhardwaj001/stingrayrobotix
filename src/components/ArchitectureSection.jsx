import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download } from 'lucide-react';
import logoWhite from '../assets_pack/icons_svg/logo_stingray_white.svg';
import cutawayImg from '../assets_pack/images_transparent_png/03_isometric_crawler_cutaway_transparent.png';
import shipWireframe from '../assets_pack/icons_svg/ship_uwild_coverage_wireframe.svg';
import { BLUEPRINT_CALLOUTS, PAYLOAD_MODES } from '../data/stingrayData';

gsap.registerPlugin(ScrollTrigger);

const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ArchitectureSection({ onOpenSimulation, onOpenBrochure }) {
  const sectionRef = useRef(null);
  const [activePayload, setActivePayload] = useState('sonar');
  const [hoveredCallout, setHoveredCallout] = useState(null);

  const currentMode = PAYLOAD_MODES[activePayload];
  const dashOffset = CIRCUMFERENCE * (1 - currentMode.coverage / 100);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Callout label pixel-percentage anchors for crisp SVG leader lines
  const calloutCoords = {
    'low-drag': { lx: 24, ly: 15, tx: 37, ty: 26 },
    'magnetic-track': { lx: 21, ly: 29, tx: 29, ty: 44 },
    thrusters: { lx: 18, ly: 46, tx: 33, ty: 42 },
    'stereo-camera': { lx: 21, ly: 78, tx: 36, ty: 63 },
    'imaging-sonar': { lx: 24, ly: 90, tx: 37, ty: 73 },
    mast: { lx: 69, ly: 14, tx: 60, ty: 19 },
    buoyancy: { lx: 73, ly: 27, tx: 57, ty: 47 },
    'alu-frame': { lx: 71, ly: 80, tx: 61, ty: 56 },
    'pump-inlet': { lx: 66, ly: 91, tx: 58, ty: 70 },
  };

  const labelBoxPos = {
    'low-drag': { left: '24%', top: '15%', align: 'right' },
    'magnetic-track': { left: '21%', top: '29%', align: 'right' },
    thrusters: { left: '18%', top: '46%', align: 'right' },
    'stereo-camera': { left: '21%', top: '78%', align: 'right' },
    'imaging-sonar': { left: '24%', top: '90%', align: 'right' },
    mast: { left: '69%', top: '14%', align: 'left' },
    buoyancy: { left: '73%', top: '27%', align: 'left' },
    'alu-frame': { left: '71%', top: '80%', align: 'left' },
    'pump-inlet': { left: '66%', top: '91%', align: 'left' },
  };

  return (
    <section id="architecture" ref={sectionRef} className="arch-section">
      <div className="arch-container">
        {/* Top System Bar */}
        <div className="arch-topbar arch-reveal">
          <div className="arch-topbar-left">
            <div className="arch-brand">
              <img src={logoWhite} alt="Stingray Robotix" />
              <div className="arch-brand-text">
                <span>STINGRAY</span>
                <span>ROBOTIX</span>
              </div>
            </div>
            <span className="arch-breadcrumb">
              STINGRAY ROBOTIX // SYSTEM ARCHITECTURE [02/05]
            </span>
          </div>

          <div className="arch-status">
            <span className="arch-status-dot" />
            <span>SYSTEM STATUS: NOMINAL // DEPTH RATING: 300M // COMPLIANCE: CLASS-READY</span>
          </div>
        </div>

        {/* Section Heading */}
        <div className="arch-heading-block arch-reveal">
          <span className="arch-yellow-pill">AUTONOMOUS HULL CRAWLER // SPEC BLUEPRINT</span>
          <h2 className="arch-headline">690 MM × 540 MM. MODULAR TO THE CORE.</h2>
          <p className="arch-subline">
            SUBSEA UWILD HULL SURVEY &amp; NON-DESTRUCTIVE TESTING PLATFORM — MIL-SPEC AUTONOMY
          </p>
        </div>

        {/* Main Blueprint Grid */}
        <div className="arch-main-grid">
          {/* Left Interactive CAD Schematic */}
          <div className="arch-cad-panel arch-reveal">
            <span className="crosshair" style={{ left: 10, top: 10, color: '#39D3E6' }} />
            <span className="crosshair" style={{ right: 10, bottom: 10, color: '#39D3E6' }} />

            <div className="arch-cad-meta">
              <span>WEIGHT: 34 KG (AIR) / 4.2 KG (SUBMERGED)</span>
            </div>

            <div className="arch-cutaway-wrap">
              <img
                src={cutawayImg}
                alt="Autonomous Hull Crawler Isometric Cutaway"
                className="arch-cutaway-img"
              />
            </div>

            {/* CAD Leader Lines + Dimension Brackets */}
            <svg className="arch-cad-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              {BLUEPRINT_CALLOUTS.map((c) => {
                const coord = calloutCoords[c.id];
                const isActive =
                  hoveredCallout === c.id || currentMode.highlightIds.includes(c.id);
                const midX = coord.lx + (coord.tx - coord.lx) * 0.45;
                return (
                  <g key={c.id}>
                    <polyline
                      points={`${coord.lx},${coord.ly} ${midX},${coord.ly} ${coord.tx},${coord.ty}`}
                      fill="none"
                      stroke={isActive ? '#F4C81A' : 'rgba(57, 211, 230, 0.55)'}
                      strokeWidth={isActive ? '0.35' : '0.22'}
                    />
                    <circle
                      cx={coord.tx}
                      cy={coord.ty}
                      r={isActive ? '0.7' : '0.45'}
                      fill={isActive ? '#F4C81A' : '#39D3E6'}
                    />
                  </g>
                );
              })}

              {/* Isometric Dimension Lines */}
              <line
                x1="71"
                y1="42"
                x2="71"
                y2="62"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="0.22"
              />
              <line
                x1="28"
                y1="72"
                x2="45"
                y2="84"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="0.22"
              />
              <line
                x1="47"
                y1="84"
                x2="68"
                y2="66"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="0.22"
              />
            </svg>

            {/* Interactive Callout Chips */}
            {BLUEPRINT_CALLOUTS.map((c) => {
              const pos = labelBoxPos[c.id];
              const isHighlighted =
                hoveredCallout === c.id || currentMode.highlightIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`arch-callout-node align-${pos.align} ${
                    isHighlighted ? 'is-highlighted' : ''
                  }`}
                  style={{ left: pos.left, top: pos.top }}
                  onMouseEnter={() => setHoveredCallout(c.id)}
                  onMouseLeave={() => setHoveredCallout(null)}
                >
                  <strong>{c.title}</strong>
                  <span className="sub">{c.subtitle}</span>
                </button>
              );
            })}

            {/* Isometric Dimension Tags */}
            <div className="arch-dim-label" style={{ right: '18%', top: '50%' }}>
              280 MM
              <br />
              HEIGHT
            </div>
            <div className="arch-dim-label" style={{ left: '30%', bottom: '15%' }}>
              540 MM WIDTH
            </div>
            <div className="arch-dim-label" style={{ left: '53%', bottom: '16%' }}>
              690 MM LENGTH
            </div>
          </div>

          {/* Right UWILD & Compliance Analytics Panel */}
          <aside className="analytics-card arch-reveal">
            <div className="analytics-head">
              <h3>UWILD &amp; COMPLIANCE ANALYTICS</h3>
              <p>REAL-TIME HULL CONDITION COVERAGE</p>
            </div>

            <div className="analytics-gauge-row">
              {/* Circular Cyan Progress Gauge */}
              <div className="radial-gauge">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={RADIUS} className="radial-gauge-bg" />
                  <circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    className="radial-gauge-progress"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div className="radial-gauge-center">
                  <span className="radial-gauge-val">{currentMode.coverage}%</span>
                  <span className="radial-gauge-lbl">COVERAGE</span>
                </div>
              </div>

              {/* Ship Wireframe with Active Sonar Scan Beam */}
              <div className="ship-wireframe-box">
                <img src={shipWireframe} alt="Vessel Hull UWILD Coverage Wireframe" />
                <div className="ship-scan-beam" />
              </div>

              {/* Live Metrics */}
              <div className="analytics-metrics">
                <div className="metric-block">
                  <strong>{currentMode.surveyed}</strong>
                  <span>SURVEYED</span>
                </div>
                <div className="metric-block">
                  <strong>{currentMode.defects}</strong>
                  <span>DEFECTS DETECTED</span>
                </div>
                <div className="metric-block">
                  <span style={{ display: 'block', color: '#94A3B8' }}>COMPLIANCE:</span>
                  <strong style={{ fontSize: '13.5px', color: '#39D3E6', marginTop: 2 }}>
                    {currentMode.compliance}
                  </strong>
                </div>
              </div>
            </div>

            <div className="scan-progress-wrap">
              <div className="scan-progress-track">
                <div
                  className="scan-progress-fill"
                  style={{ width: `${currentMode.coverage}%` }}
                />
              </div>
              <div className="scan-rate-line">
                SCAN RATE: {currentMode.scanRate} // HULL ADHESION: {currentMode.adhesion}
              </div>
            </div>

            {/* Interactive Payload Selector */}
            <div>
              <div className="payload-selector-label">MODULAR PAYLOAD MOUNT</div>
              <div className="payload-tabs">
                {Object.values(PAYLOAD_MODES).map((mode) => {
                  const isActive = activePayload === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      className={`payload-tab ${isActive ? 'active' : ''}`}
                      onClick={() => setActivePayload(mode.id)}
                    >
                      {isActive && <span className="payload-tab-dot" />}
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="payload-interface-line">
                INTERFACE: {currentMode.interface} // DRAW: {currentMode.draw}
              </div>
            </div>

            <div className="analytics-cta-stack">
              <button type="button" className="btn-yellow-wide" onClick={onOpenSimulation}>
                <span>Open Simulation System</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </button>
              <button type="button" className="btn-outline-wide" onClick={onOpenBrochure}>
                <span>Download Brochure</span>
                <Download size={15} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
