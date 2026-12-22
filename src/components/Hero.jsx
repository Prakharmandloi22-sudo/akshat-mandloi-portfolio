import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import '../styles/global.css';

export default function Hero({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState('ui');
  const [isOverLetter, setIsOverLetter] = useState(false);
  const canvasRef = useRef(null);
  const ballRef = useRef(null);
  const textRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const ballEl = ballRef.current;
    if (!canvasEl || !ballEl) return;

    const getBounds = () => ({
      maxX: Math.max(0, canvasEl.clientWidth - ballEl.offsetWidth),
      maxY: Math.max(0, canvasEl.clientHeight - ballEl.offsetHeight)
    });

    const initialBounds = getBounds();
    // Start in top-right corner, then wander randomly across the box
    let x = Math.max(0, initialBounds.maxX - 24);
    let y = Math.min(initialBounds.maxY, 36);
    let angle = Math.PI * 0.78;
    const speed = 78; // px per second
    let lastTime = performance.now();
    let overTextState = false;
    let frameId = 0;

    const rectsIntersect = (a, b, pad = 2) =>
      a.left < b.right + pad &&
      a.right > b.left - pad &&
      a.top < b.bottom + pad &&
      a.bottom > b.top - pad;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const { maxX, maxY } = getBounds();

      // Gentle random steering for organic unpredictable movement
      angle += (Math.random() - 0.5) * 1.9 * dt;

      x += Math.cos(angle) * speed * dt;
      y += Math.sin(angle) * speed * dt;

      // Bounce off inner box edges with slight random deflection
      if (x <= 0) {
        x = 0;
        angle = Math.PI - angle + (Math.random() - 0.5) * 0.45;
      } else if (x >= maxX) {
        x = maxX;
        angle = Math.PI - angle + (Math.random() - 0.5) * 0.45;
      }

      if (y <= 0) {
        y = 0;
        angle = -angle + (Math.random() - 0.5) * 0.45;
      } else if (y >= maxY) {
        y = maxY;
        angle = -angle + (Math.random() - 0.5) * 0.45;
      }

      ballEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

      // Become transparent whenever overlapping any visible letter element inside the box
      const ballRect = ballEl.getBoundingClientRect();
      const textHit = textRef.current
        ? Array.from(textRef.current.querySelectorAll('span')).some((el) => {
            const rect = el.getBoundingClientRect();
            const pad = -Math.min(12, Math.round(rect.height * 0.15));
            return rectsIntersect(ballRect, rect, pad);
          })
        : false;
      const badgeHit = badgeRef.current
        ? rectsIntersect(ballRect, badgeRef.current.getBoundingClientRect(), -2)
        : false;
      const hitsLetter = textHit || badgeHit;

      if (hitsLetter !== overTextState) {
        overTextState = hitsLetter;
        setIsOverLetter(hitsLetter);
      }

      frameId = requestAnimationFrame(tick);
    };

    ballEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, []);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-full-wrapper">
        {/* Top Reference Bar Matching Image 1 */}
        <div className="hero-ref-top-bar font-mono">
          <button 
            className="ref-pill-btn"
            onClick={() => {
              if (onOpenContact) onOpenContact();
              else scrollToSection('#contact');
            }}
          >
            Let's work ↗
          </button>
          <span className="ref-top-meta">AM® / PORTFOLIO 2026</span>
        </div>

        <div className="hero-container">
          {/* Left Column: Typography & CTAs */}
          <motion.div 
            className="hero-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-subhead-wrapper font-mono">
              <span className="hero-subhead">UI/UX PORTFOLIO</span>
            </div>

          <h1 className="hero-title font-heading">
            <span className="hero-name-black">{portfolioData.personalInfo.heroHeading.first}</span>
            <span className="hero-name-orange">{portfolioData.personalInfo.heroHeading.second}</span>
          </h1>

          <p className="hero-description font-body">
            {portfolioData.personalInfo.heroTagline}
          </p>

          <div className="hero-actions">
            <button 
              className="btn btn-primary-dark"
              onClick={() => scrollToSection('#work')}
            >
              VIEW WORK
              <span className="btn-icon-square">
                <ArrowUpRight size={12} />
              </span>
            </button>

            <button 
              className="btn btn-outline-dark"
              onClick={() => {
                if (onOpenContact) onOpenContact();
                else scrollToSection('#contact');
              }}
            >
              LET'S TALK
              <span className="btn-icon-square">
                <ArrowUpRight size={12} />
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Exact 1:1 Figma Mockup Card */}
        <motion.div 
          className="hero-right"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="figma-hero-card">
            {/* Top Bar inside card */}
            <div className="card-top-bar font-mono">
              <span className="design-version text-orange">DESIGN 1.01</span>
              <span className="designer-name">{portfolioData.personalInfo.name}</span>
            </div>

            {/* Canvas Area */}
            <div className="card-canvas" ref={canvasRef}>
              {/* Floating Top Left Badge */}
              <motion.div 
                ref={badgeRef}
                className="hero-badge-box font-mono"
                whileHover={{ y: -3 }}
                onClick={() => setActiveTab(activeTab === 'ui' ? 'code' : 'ui')}
              >
                <span className="badge-num text-orange">01</span>
                <h4 className="badge-title font-heading">UI/UX</h4>
                <span className="badge-sub font-mono">DESIGNER</span>
              </motion.div>

              {/* Floating Glowing Orange Circle Widget (moves randomly inside box, transparent over letters) */}
              <div
                ref={ballRef}
                className={`hero-orange-circle ${isOverLetter ? 'over-letter' : ''}`}
                onClick={() => setActiveTab(activeTab === 'ui' ? 'code' : 'ui')}
              >
                <span className="center-dot"></span>
              </div>

              {/* Center UI / UX Typography Display */}
              <div ref={textRef} className="hero-center-typography font-heading">
                {activeTab === 'ui' ? (
                  <div className="ui-ux-combo font-heading">
                    <span className="text-ui">UI</span>
                    <span className="text-ux-outline">UX</span>
                    <div className="red-underline-bar"></div>
                  </div>
                ) : (
                  <div className="code-mode-combo font-mono">
                    <span className="code-tag text-orange">&lt;DeveloperHanded /&gt;</span>
                    <span className="code-sub">Component Specs Ready</span>
                  </div>
                )}
              </div>

              {/* Bottom Right Circle Arc graphic */}
              <div className="bottom-circle-arc"></div>
            </div>

            {/* Bottom Bar inside card */}
            <div className="card-bottom-bar font-mono">
              <span>TYPE / SCALE</span>
              <span>FORM / FUNCTION</span>
            </div>
          </div>
        </motion.div>
        </div>

        {/* Bottom Reference Bar Matching Image 1 */}
        <div className="hero-ref-bottom-bar">
          <div className="ref-bottom-left font-mono" onClick={() => scrollToSection('#case-studies')}>
            <div className="ref-mini-thumb">
              <span className="thumb-star">✦</span>
            </div>
            <div className="ref-thumb-text">
              <span className="label-top">SELECTED WORK</span>
              <span className="label-range">01 — 04 ↗</span>
            </div>
          </div>

          <div className="ref-bottom-right">
            <span className="right-mono font-mono">INDEPENDENT UI/UX DESIGNER</span>
            <span className="right-serif font-body">for brands ready to shift</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: calc(var(--header-height) + 1.5rem);
          padding-bottom: 5rem;
          background: linear-gradient(180deg, #F5F3EC 0%, #EBF0DC 60%, #E6ECE0 100%);
          min-height: 94vh;
          display: flex;
          align-items: center;
        }

        .hero-full-wrapper {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          width: 100%;
        }

        .hero-ref-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(17, 17, 19, 0.08);
        }

        .ref-pill-btn {
          background: #111113;
          color: #FFFFFF;
          border-radius: var(--radius-full);
          padding: 0.5rem 1.25rem;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          cursor: pointer;
          transition: transform var(--transition-fast), background var(--transition-fast);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }

        .ref-pill-btn:hover {
          transform: translateY(-2px);
          background: #000000;
        }

        .ref-top-meta {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-dark-secondary);
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        /* Bottom Reference Bar */
        .hero-ref-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.75rem;
          border-top: 1px solid rgba(17, 17, 19, 0.1);
          margin-top: 1rem;
        }

        .ref-bottom-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          cursor: pointer;
          transition: transform var(--transition-fast);
        }

        .ref-bottom-left:hover {
          transform: translateX(4px);
        }

        .ref-mini-thumb {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: #111113;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }

        .thumb-star {
          color: var(--accent-orange);
          font-size: 1rem;
        }

        .ref-thumb-text {
          display: flex;
          flex-direction: column;
        }

        .label-top {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-dark-primary);
        }

        .label-range {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-orange);
        }

        .ref-bottom-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.15rem;
        }

        .right-mono {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: var(--text-dark-secondary);
        }

        .right-serif {
          font-size: 1.05rem;
          font-weight: 500;
          font-style: normal;
          color: var(--text-dark-primary);
        }

        .hero-subhead {
          font-size: 0.775rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-dark-secondary);
          display: block;
          margin-bottom: 1.25rem;
        }

        .hero-title {
          font-size: clamp(3.8rem, 7.5vw, 6.4rem);
          font-weight: 800;
          line-height: 0.94;
          letter-spacing: -0.035em;
          display: flex;
          flex-direction: column;
          margin-bottom: 1.75rem;
        }

        .hero-name-black {
          color: var(--text-dark-primary);
        }

        .hero-name-orange {
          color: var(--accent-orange);
        }

        .hero-description {
          font-size: clamp(1.1rem, 1.8vw, 1.3rem);
          color: var(--text-dark-secondary);
          line-height: 1.5;
          max-width: 500px;
          margin-bottom: 2.5rem;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        /* 1:1 Figma Card Right Column */
        .figma-hero-card {
          background-color: #141416;
          border-radius: var(--radius-xl);
          padding: 1.75rem;
          color: #FFFFFF;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.22);
          position: relative;
          height: 480px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }

        .card-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.65rem;
          letter-spacing: 0.08em;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .card-top-bar .designer-name {
          color: var(--text-light-muted);
        }

        .card-canvas {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          isolation: isolate;
        }

        /* Floating Badge Top Left */
        .hero-badge-box {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: #FFFFFF;
          color: #111113;
          padding: 1rem 1.2rem;
          border-radius: 12px;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.25);
          cursor: pointer;
          z-index: 10;
        }

        .badge-num {
          font-size: 0.65rem;
          font-weight: 800;
        }

        .badge-title {
          font-size: 1.3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-top: 2px;
        }

        .badge-sub {
          font-size: 0.55rem;
          color: var(--text-dark-muted);
          letter-spacing: 0.08em;
          display: block;
          margin-top: 2px;
        }

        /* Floating Orange Circle Widget (random motion inside box, transparent over letters) */
        .hero-orange-circle {
          position: absolute;
          top: 0;
          left: 0;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: var(--accent-orange);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 35px var(--accent-orange-glow);
          cursor: pointer;
          z-index: 8;
          mix-blend-mode: screen;
          opacity: 0.96;
          will-change: transform, opacity;
          transition: opacity 0.28s ease, box-shadow 0.28s ease;
        }

        .hero-orange-circle.over-letter {
          opacity: 0.34;
          box-shadow: 0 0 24px rgba(239, 68, 35, 0.25);
        }

        .center-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #FFFFFF;
        }

        /* UI UX Stroke Typography Center */
        .hero-center-typography {
          position: relative;
          text-align: center;
          z-index: 5;
        }

        .ui-ux-combo {
          display: inline-flex;
          align-items: flex-end;
          gap: 0.8rem;
          position: relative;
        }

        .text-ui {
          font-size: 10.5rem;
          font-weight: 800;
          line-height: 0.82;
          color: #FFFFFF;
          letter-spacing: -0.05em;
        }

        .text-ux-outline {
          font-size: 10.5rem;
          font-weight: 800;
          line-height: 0.82;
          color: transparent;
          -webkit-text-stroke: 3px #FFFFFF;
          letter-spacing: -0.05em;
        }

        .red-underline-bar {
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 240px;
          height: 4px;
          background: var(--accent-orange);
          border-radius: 2px;
        }

        .code-mode-combo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.55rem;
          padding: 4.5rem 1rem 0.5rem;
          max-width: 100%;
        }

        .code-tag {
          font-size: clamp(1.15rem, 2.4vw, 1.85rem);
          font-weight: 800;
          line-height: 1.15;
          white-space: nowrap;
        }

        .code-sub {
          font-size: 0.85rem;
          color: var(--text-light-muted);
        }

        .bottom-circle-arc {
          position: absolute;
          bottom: -30px;
          right: -30px;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          pointer-events: none;
        }

        .card-bottom-bar {
          display: flex;
          justify-content: space-between;
          font-size: 0.625rem;
          color: var(--text-light-muted);
          letter-spacing: 0.08em;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .hero-title {
            font-size: clamp(2.6rem, 8vw, 4.4rem);
          }

          .figma-hero-card {
            height: 380px;
          }

          .text-ui, .text-ux-outline {
            font-size: clamp(4.5rem, 16vw, 7rem);
          }
        }

        @media (max-width: 640px) {
          .hero-section {
            padding-top: calc(var(--header-height) + 1rem);
            padding-bottom: 3rem;
            min-height: auto;
          }

          .hero-full-wrapper {
            gap: 1.75rem;
          }

          .hero-ref-top-bar {
            padding-bottom: 0.75rem;
          }

          .ref-top-meta {
            font-size: 0.68rem;
            letter-spacing: 0.08em;
          }

          .hero-description {
            font-size: 1rem;
            margin-bottom: 1.75rem;
          }

          .hero-actions {
            flex-wrap: wrap;
            gap: 0.75rem;
            width: 100%;
          }

          .hero-actions .btn {
            flex: 1;
            min-width: 140px;
            padding: 0.75rem 1rem;
            font-size: 0.78rem;
          }

          .figma-hero-card {
            height: 320px;
            padding: 1.25rem;
          }

          .text-ui, .text-ux-outline {
            font-size: clamp(3.4rem, 14vw, 5rem);
          }

          .code-mode-combo {
            padding: 3.75rem 0.5rem 0.25rem;
          }

          .code-tag {
            font-size: clamp(1rem, 5.2vw, 1.4rem);
          }

          .code-sub {
            font-size: 0.75rem;
          }

          .red-underline-bar {
            max-width: 130px;
            width: 50%;
          }

          .hero-badge-box {
            top: 0.85rem;
            left: 0.85rem;
            padding: 0.5rem 0.75rem;
          }

          .badge-title {
            font-size: 1rem;
          }

          .hero-orange-circle {
            width: 54px;
            height: 54px;
          }

          .hero-ref-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.25rem;
            padding-top: 1.25rem;
          }

          .ref-bottom-right {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
