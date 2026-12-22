import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/global.css';

export default function CoreSkills() {
  const [activeSkill, setActiveSkill] = useState('WEBSITE DESIGN');

  const skillsList = [
    { name: 'APP DESIGN', group: 'PRODUCT' },
    { name: 'WEBSITE DESIGN', group: 'WEB' },
    { name: 'DASHBOARD DESIGN', group: 'SYSTEMS' },
    { name: 'UX RESEARCH', group: 'STRATEGY' },
    { name: 'INFORMATION ARCHITECTURE', group: 'STRUCTURE' },
    { name: 'UI DESIGN', group: 'CRAFT' },
    { name: 'USER FLOW', group: 'LOGIC' },
    { name: 'USABILITY TESTING', group: 'VALIDATION' },
    { name: 'UX STRATEGY', group: 'STRATEGY' },
    { name: 'PROTOTYPING', group: 'MOTION' },
    { name: 'WIREFRAMING', group: 'BLUEPRINT' }
  ];

  const allTools = [
    { name: 'FIGMA', accent: '#A259FF' },
    { name: 'FRAMER', accent: '#0099FF' },
    { name: 'FIGJAM', accent: '#FF7262' },
    { name: 'SKETCH', accent: '#FDB300' },
    { name: 'AI DESIGN TOOLS', accent: '#EF4423' },
    { name: 'FIGMA MAKE', accent: '#F24E1E' },
    { name: 'WORDPRESS', accent: '#38BDF8' },
    { name: 'CANVA', accent: '#00C4CC' }
  ];

  const activeItem = skillsList.find((s) => s.name === activeSkill) || skillsList[0];

  return (
    <section id="skills" className="core-skills-section">
      <div className="container">
        <motion.div
          id="core-skills"
          className="core-skills-dark-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          {/* Ambient subtle accent glows */}
          <div className="skills-ambient-glow" aria-hidden="true" />

          {/* Compact Header Row */}
          <div className="skills-card-top-bar">
            <div className="skills-title-group">
              <span className="skills-kicker font-mono">
                <span className="kicker-dot" />
                CAPABILITIES &amp; STACK
              </span>
              <h2 className="skills-title-heading font-heading">CORE SKILLS</h2>
            </div>

            <div className="skills-header-right font-mono">
              <span className="skills-active-focus">
                FOCUS: <strong>{activeItem.group}</strong>
              </span>
              <span className="skills-meta-tag">(03) — TOOLKIT</span>
            </div>
          </div>

          {/* Compact 2-Column Editorial Bento Grid */}
          <div className="skills-bento-grid">
            {/* Left Column: Interactive Capabilities */}
            <div className="skills-capabilities-pane">
              <span className="pane-label font-mono">DISCIPLINES · 11</span>
              <div className="skills-chip-wall">
                {skillsList.map((skill) => {
                  const isActive = activeSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`skill-chip-btn font-heading ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setActiveSkill(skill.name)}
                      onClick={() => setActiveSkill(skill.name)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeSkillHighlight"
                          className="skill-chip-active-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="skill-chip-label">
                        {isActive && <span className="skill-star">✦</span>}
                        {skill.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Compact Tools Dock */}
            <div className="tools-dock-pane">
              <div className="tools-dock-header font-mono">
                <span className="pane-label">TOOLS · 08</span>
                <span className="tools-dock-badge">DAILY DRIVER</span>
              </div>

              <div className="tools-pills-matrix font-mono">
                {allTools.map((tool) => (
                  <div key={tool.name} className="tool-dark-pill">
                    <span
                      className="tool-accent-dot"
                      style={{ backgroundColor: tool.accent }}
                    />
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .core-skills-section {
          padding: 2.5rem 0 4.5rem;
          background-color: var(--bg-light);
        }

        .core-skills-dark-card {
          position: relative;
          overflow: hidden;
          max-width: 1080px;
          margin: 0 auto;
          background: linear-gradient(145deg, #151518 0%, #0E0E11 100%);
          color: #FFFFFF;
          border-radius: 26px;
          padding: 2rem 2.25rem;
          box-shadow: 0 18px 44px rgba(0, 0, 0, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.09);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .skills-ambient-glow {
          position: absolute;
          top: -90px;
          right: -60px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(199, 232, 91, 0.12) 0%, rgba(239, 68, 35, 0.05) 45%, transparent 70%);
          pointer-events: none;
        }

        .skills-card-top-bar {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 1.15rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        }

        .skills-title-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .skills-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: rgba(255, 255, 255, 0.55);
        }

        .kicker-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #C7E85B;
          box-shadow: 0 0 8px rgba(199, 232, 91, 0.8);
        }

        .skills-title-heading {
          font-size: clamp(1.75rem, 3vw, 2.35rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.03em;
          color: #FFFFFF;
        }

        .skills-header-right {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .skills-active-focus {
          font-size: 0.66rem;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.3rem 0.7rem;
          border-radius: var(--radius-full);
        }

        .skills-active-focus strong {
          color: #C7E85B;
        }

        .skills-meta-tag {
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: rgba(255, 255, 255, 0.6);
        }

        /* Compact 2-Column Bento Body */
        .skills-bento-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 1.75rem;
          align-items: stretch;
        }

        .skills-capabilities-pane {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          justify-content: center;
        }

        .pane-label {
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: rgba(255, 255, 255, 0.45);
        }

        .skills-chip-wall {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-chip-btn {
          position: relative;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          padding: 0.48rem 0.95rem;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: rgba(255, 255, 255, 0.68);
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease;
          overflow: hidden;
        }

        .skill-chip-btn:hover {
          color: #FFFFFF;
          border-color: rgba(255, 255, 255, 0.25);
        }

        .skill-chip-btn.active {
          color: #111113;
          border-color: #C7E85B;
          box-shadow: 0 0 22px rgba(199, 232, 91, 0.32);
        }

        .skill-chip-active-bg {
          position: absolute;
          inset: 0;
          background: #C7E85B;
          border-radius: var(--radius-full);
          z-index: 0;
        }

        .skill-chip-label {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          white-space: nowrap;
        }

        .skill-star {
          font-size: 0.72rem;
        }

        /* Tools Dock Panel */
        .tools-dock-pane {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 1.15rem 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.9rem;
        }

        .tools-dock-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .tools-dock-badge {
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #EF4423;
          background: rgba(239, 68, 35, 0.12);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-full);
        }

        .tools-pills-matrix {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
        }

        .tool-dark-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.045);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 0.52rem 0.75rem;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: rgba(255, 255, 255, 0.9);
          cursor: default;
          transition: all var(--transition-fast);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .tool-dark-pill:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.28);
          transform: translateY(-1px);
        }

        .tool-accent-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        @media (max-width: 960px) {
          .skills-bento-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }

        @media (max-width: 768px) {
          .core-skills-section {
            padding: 2rem 0 3.5rem;
          }

          .core-skills-dark-card {
            padding: 1.35rem 1.15rem;
            border-radius: 20px;
            gap: 1.15rem;
          }

          .skills-card-top-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.65rem;
            padding-bottom: 0.9rem;
          }

          .skills-header-right {
            width: 100%;
            justify-content: space-between;
          }

          .skills-title-heading {
            font-size: 1.6rem;
          }

          .skill-chip-btn {
            padding: 0.4rem 0.75rem;
            font-size: 0.72rem;
          }

          .tools-dock-pane {
            padding: 0.95rem;
            border-radius: 14px;
          }

          .tools-pills-matrix {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.4rem;
          }

          .tool-dark-pill {
            padding: 0.45rem 0.6rem;
            font-size: 0.62rem;
          }
        }
      `}</style>
    </section>
  );
}
