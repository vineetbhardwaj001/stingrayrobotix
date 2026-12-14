import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { RND_ROLES } from '../data/stingrayData';

export function SimulationModal({ onClose }) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(true);
  const [mode, setMode] = useState('cavitation'); // 'cavitation' | 'sonar'
  const [controlMode, setControlMode] = useState('auto'); // 'auto' | 'manual'
  const [stats, setStats] = useState({
    cleanedPct: 18.4,
    fuelSaved: '4.6%',
    adhesion: '1,800 N',
    pressure: '350 BAR',
  });

  const keysRef = useRef({});
  const stateRef = useRef({
    x: 110,
    y: 90,
    vx: 2.4,
    vy: 0,
    dir: 1,
    angle: 0,
    grid: [],
    cols: 28,
    rows: 14,
  });

  // Keyboard listeners for manual WASD / Arrow drive
  useEffect(() => {
    const down = (e) => {
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const up = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  const resetGrid = () => {
    const st = stateRef.current;
    st.grid = Array.from({ length: st.cols * st.rows }, () => ({
      fouling: 0.4 + Math.random() * 0.6,
      scanned: false,
    }));
    st.x = 70;
    st.y = 70;
    st.dir = 1;
    st.angle = 0;
  };

  useEffect(() => {
    resetGrid();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let tick = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const st = stateRef.current;
      const cellW = w / st.cols;
      const cellH = h / st.rows;

      if (running) {
        if (controlMode === 'auto') {
          st.x += 2.6 * st.dir;
          if (st.x > w - 45) {
            st.dir = -1;
            st.y += 42;
          } else if (st.x < 45) {
            st.dir = 1;
            st.y += 42;
          }
          if (st.y > h - 45) {
            st.y = 55;
            st.x = 55;
            st.dir = 1;
          }
          st.angle = st.dir > 0 ? 0 : Math.PI;
        } else {
          const speed = 3.2;
          let dx = 0;
          let dy = 0;
          if (keysRef.current['arrowright'] || keysRef.current['d']) dx += speed;
          if (keysRef.current['arrowleft'] || keysRef.current['a']) dx -= speed;
          if (keysRef.current['arrowdown'] || keysRef.current['s']) dy += speed;
          if (keysRef.current['arrowup'] || keysRef.current['w']) dy -= speed;
          st.x = Math.max(36, Math.min(w - 36, st.x + dx));
          st.y = Math.max(36, Math.min(h - 36, st.y + dy));
          if (dx !== 0 || dy !== 0) st.angle = Math.atan2(dy, dx);
        }

        // Clean or scan cells under crawler footprint
        const cCol = Math.floor(st.x / cellW);
        const cRow = Math.floor(st.y / cellH);
        for (let r = cRow - 1; r <= cRow + 1; r++) {
          for (let c = cCol - 1; c <= cCol + 1; c++) {
            if (r >= 0 && r < st.rows && c >= 0 && c < st.cols) {
              const cell = st.grid[r * st.cols + c];
              if (cell) {
                if (mode === 'cavitation') {
                  cell.fouling = Math.max(0, cell.fouling - 0.14);
                }
                cell.scanned = true;
              }
            }
          }
        }
      }

      // Draw Steel Hull Plate Grid
      ctx.fillStyle = '#09141d';
      ctx.fillRect(0, 0, w, h);

      let cleanedCount = 0;
      for (let r = 0; r < st.rows; r++) {
        for (let c = 0; c < st.cols; c++) {
          const cell = st.grid[r * st.cols + c];
          const x = c * cellW;
          const y = r * cellH;
          if (cell) {
            if (cell.fouling < 0.15) cleanedCount++;
            if (cell.fouling > 0.05) {
              ctx.fillStyle = `rgba(116, 148, 72, ${cell.fouling * 0.55})`;
              ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
            }
            if (cell.scanned) {
              ctx.strokeStyle =
                mode === 'sonar' ? 'rgba(57, 211, 230, 0.32)' : 'rgba(57, 211, 230, 0.12)';
              ctx.strokeRect(x + 0.5, y + 0.5, cellW - 1, cellH - 1);
            }
          }
        }
      }

      // Hull seam lines
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let y = cellH * 3; y < h; y += cellH * 3) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw Sonar Ring or Cavitation Glow around crawler
      ctx.save();
      ctx.translate(st.x, st.y);
      if (mode === 'sonar') {
        const pulse = (tick % 45) / 45;
        ctx.beginPath();
        ctx.arc(0, 0, 28 + pulse * 78, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(57, 211, 230, ${(1 - pulse) * 0.7})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 36, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(57, 211, 230, 0.16)';
        ctx.fill();
      }

      // Draw Yellow Crawler Top-Down Silhouette
      ctx.rotate(st.angle);
      // Magnetic tracks
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-26, -22, 52, 8);
      ctx.fillRect(-26, 14, 52, 8);
      // Yellow chassis
      ctx.fillStyle = '#F4C81A';
      ctx.beginPath();
      ctx.roundRect(-24, -15, 48, 30, 6);
      ctx.fill();
      // 4 Vertical thruster rings
      ctx.fillStyle = '#090d11';
      [
        [-11, -7],
        [11, -7],
        [-11, 7],
        [11, 7],
      ].forEach(([tx, ty]) => {
        ctx.beginPath();
        ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
      // Front stereo camera bar
      ctx.fillStyle = '#39D3E6';
      ctx.fillRect(21, -7, 4, 14);
      ctx.restore();

      tick++;
      if (tick % 12 === 0 && st.grid.length > 0) {
        const pct = ((cleanedCount / st.grid.length) * 100).toFixed(1);
        const fuel = (Number(pct) * 0.25).toFixed(1);
        setStats({
          cleanedPct: pct,
          fuelSaved: `${fuel}%`,
          adhesion: mode === 'cavitation' ? '1,800 N' : '1,920 N',
          pressure: mode === 'cavitation' ? '350 BAR' : '1.2 MHz',
        });
      }

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [running, mode, controlMode]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: '#F4C81A',
                letterSpacing: '0.1em',
              }}
            >
              STINGRAY SIM // LIVE HULL TRAVERSAL SANDBOX
            </span>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, marginTop: 4 }}>
              AUTONOMOUS HULL CRAWLER SIMULATION SYSTEM
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: '#F4C81A',
                color: '#090d11',
                fontWeight: 700,
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {running ? <Pause size={14} /> : <Play size={14} />}
              {running ? 'Pause Sim' : 'Resume Sim'}
            </button>

            <button
              type="button"
              onClick={() => setMode((m) => (m === 'cavitation' ? 'sonar' : 'cavitation'))}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: 'rgba(57,211,230,0.14)',
                border: '1px solid #39D3E6',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Sparkles size={14} />
              Mode: {mode === 'cavitation' ? 'Cavitation Cleaning (350 Bar)' : 'UWILD Sonar Scan'}
            </button>

            <button
              type="button"
              onClick={() => setControlMode((c) => (c === 'auto' ? 'manual' : 'auto'))}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              Drive: {controlMode === 'auto' ? 'Autonomous Path' : 'Manual (WASD / Arrows)'}
            </button>

            <button
              type="button"
              onClick={resetGrid}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <RotateCcw size={14} /> Reset Hull
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 16,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: '#39D3E6',
            }}
          >
            <span>CLEANED: {stats.cleanedPct}%</span>
            <span>DRAG SAVED: {stats.fuelSaved}</span>
            <span>ADHESION: {stats.adhesion}</span>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={880}
          height={390}
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: 10,
            border: '1px solid rgba(57, 211, 230, 0.35)',
            display: 'block',
          }}
        />
        <p
          style={{
            marginTop: 10,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'rgba(203, 213, 225, 0.72)',
          }}
        >
          TIP: Switch to Manual Drive to steer the 690×540 mm crawler using WASD or Arrow Keys over
          biofouled hull plating (green algae layer).
        </p>
      </div>
    </div>
  );
}

export function BrochureModal({ onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 760 }}>
        <div className="modal-head">
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: '#F4C81A',
                letterSpacing: '0.1em',
              }}
            >
              TECHNICAL DATASHEET // REV 4.2 (2026)
            </span>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, marginTop: 4 }}>
              STINGRAY CRAWLER ROV &amp; SR-CAV-M04 BROCHURE
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            marginBottom: 20,
          }}
        >
          {[
            ['Dimensions', '690 × 540 × 280 mm (One-Man Portable)'],
            ['Weight', '34 kg (Air) / 4.2 kg (Submerged)'],
            ['Adhesion System', 'N52 Magnetic Tracks + 4× Vertical Thrusters (1,800 N)'],
            ['Cavitation Module', '4× Fluid Nozzles · 350 Bar Nominal · Zero Coating Loss'],
            ['Sensors & Optics', 'Stereoscopic Camera + 1.2 MHz Imaging Sonar + NDT Bay'],
            ['Compliance', 'DNV-GL / ABS UWILD Ready · Up to 12-Yr Docking Extension'],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                padding: 14,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(57,211,230,0.2)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  color: '#39D3E6',
                  marginBottom: 4,
                }}
              >
                {k.toUpperCase()}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-rnd-primary"
            style={{ padding: '11px 20px' }}
          >
            <Download size={15} />
            <span>Save / Print Spec Sheet PDF</span>
          </button>
          <a
            href="https://wa.me/917830008191?text=Please%20share%20the%20full%20Stingray%20Robotix%20technical%20brochure."
            target="_blank"
            rel="noreferrer"
            className="btn-rnd-whatsapp"
          >
            <ExternalLink size={15} />
            <span>Request Fleet Trial via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ initialTab = 'contact', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 740 }}>
        <div className="modal-head">
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: '#F4C81A',
                letterSpacing: '0.1em',
              }}
            >
              STINGRAY ROBOTIX PVT. LTD. // SAHARANPUR, IN
            </span>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, marginTop: 4 }}>
              {tab === 'recruitment'
                ? "JOIN INDIA'S FIRST WORKING-CLASS ROV TEAM"
                : 'CONNECT WITH STINGRAY ROBOTIX'}
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          <button
            type="button"
            onClick={() => {
              setTab('contact');
              setSubmitted(false);
            }}
            className={`payload-tab ${tab === 'contact' ? 'active' : ''}`}
            style={{ padding: '9px 16px' }}
          >
            Commercial / Fleet Inquiry
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('recruitment');
              setSubmitted(false);
            }}
            className={`payload-tab ${tab === 'recruitment' ? 'active' : ''}`}
            style={{ padding: '9px 16px' }}
          >
            Deep-Sea R&amp;D Recruitment
          </button>
        </div>

        {tab === 'recruitment' && (
          <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
            {RND_ROLES.map((role) => (
              <div
                key={role.title}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', gap: 7 }}>
                    <Cpu size={16} color="#F4C81A" />
                    {role.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: '#39D3E6',
                      marginTop: 3,
                    }}
                  >
                    {role.track} · {role.location}
                  </div>
                </div>
                <a
                  href={`https://wa.me/917830008191?text=${encodeURIComponent(
                    `Hi Stingray Robotix, I want to apply for ${role.title}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-cta-btn"
                  style={{ padding: '7px 14px', fontSize: 12 }}
                >
                  Apply via WhatsApp
                </a>
              </div>
            ))}
          </div>
        )}

        {submitted ? (
          <div
            style={{
              padding: 24,
              borderRadius: 12,
              background: 'rgba(16,185,129,0.12)',
              border: '1px solid rgba(16,185,129,0.4)',
              textAlign: 'center',
            }}
          >
            <CheckCircle2 size={34} color="#10b981" style={{ margin: '0 auto 10px' }} />
            <h4 style={{ fontSize: 17, marginBottom: 6 }}>Telemetry Request Logged</h4>
            <p style={{ fontSize: 13, color: 'rgba(226,232,240,0.8)' }}>
              Our engineering desk at office@stingrayrobotix.com (+91 7830008191) will respond
              shortly.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            style={{ display: 'grid', gap: 12 }}
          >
            <input
              required
              placeholder="Full Name / Vessel Operator"
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#fff',
              }}
            />
            <input
              required
              type="email"
              placeholder="Work Email (e.g. fleet@maritime.com)"
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#fff',
              }}
            />
            <textarea
              required
              rows={3}
              placeholder={
                tab === 'recruitment'
                  ? 'Share your robotics / CAD / firmware background & GitHub or portfolio link...'
                  : 'Tell us about your vessel UWILD or hull maintenance requirements...'
              }
              style={{
                padding: '11px 14px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#fff',
                resize: 'vertical',
              }}
            />
            <button type="submit" className="btn-yellow-wide">
              Send Dispatch to Stingray R&amp;D Desk
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
