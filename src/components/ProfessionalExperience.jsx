import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Layers, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import '../styles/global.css';

export default function ProfessionalExperience() {
  const role = portfolioData.currentRole;
  const [activeFocus, setActiveFocus] = useState('01');

  const focusMeta = {
    '01': { icon: Monitor, tag: 'IA & CONVERSION' },
    '02': { icon: Smartphone, tag: 'TOUCH ERGONOMICS' },
    '03': { icon: Layers, tag: 'FIGMA TOKENS' },
    '04': { icon: Users, tag: 'DEV HANDOFF' }
  };

  return (
    <section id="experience" className="prof-exp-section">
      <div className="container">
        {/* Top Header Meta */}
        <div className="section-meta-header font-mono">
          <span className="section-num">02</span>
          <span className="section-title">PROFESSIONAL EXPERIENCE</span>
        </div>

        {/* Top Grid Layout */}
        <div className="prof-exp-layout">
          {/* Left Column: Current Chapter 6DEGREESIT Box */}
          <motion.div 
            className="current-chapter-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="chapter-header font-mono">
              <span className="red-dot"></span>
              <span className="chapter-tag">CURRENT CHAPTER</span>
            </div>

            <h3 className="company-title font-heading">{role.company}</h3>
            <span className="role-subtitle font-heading">{role.role}</span>

            <div className="role-meta-info font-mono">
              <span>{role.tenure}</span>
              <span className="dot-sep">•</span>
              <span>{role.location}</span>
            </div>

            <p className="role-summary">{role.summary}</p>
          </motion.div>

          {/* Right Column: Narrative & Capabilities */}
          <motion.div 
            className="exp-narrative-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="narrative-heading font-heading">
              {role.headline}
            </h2>

            <p className="narrative-bio">
              {role.bio}
            </p>

            {/* 6 Capability Pills Grid */}
            <div className="capabilities-pills-grid font-mono">
              {role.capabilities.map((cap) => (
                <div key={cap.num} className="cap-pill-item">
                  <span className="cap-num">{cap.num}</span>
                  <span className="cap-name">{cap.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ROLE FOCUS · WHAT I WORKED ON Compact Bento Row */}
        <div className="role-focus-section">
          <div className="role-focus-header font-mono">
            <div className="rf-header-left">
              <span className="rf-tag text-orange">ROLE FOCUS</span>
              <span className="rf-dot-sep">·</span>
              <span className="rf-title">WHAT I WORKED ON</span>
            </div>
            <span className="rf-count-pill">04 CORE PILLARS</span>
          </div>

          <div className="role-focus-grid">
            {portfolioData.roleFocus.map((item) => {
              const meta = focusMeta[item.num] || { icon: Monitor, tag: 'FOCUS' };
              const IconComp = meta.icon;
              const isActive = activeFocus === item.num;

              return (
                <motion.div
                  key={item.num}
                  className={`rf-card ${isActive ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  onMouseEnter={() => setActiveFocus(item.num)}
                  onClick={() => setActiveFocus(item.num)}
                >
                  <div className="rf-card-top">
                    <span className="rf-num font-mono">{item.num}</span>
                    <span className="rf-icon-box">
                      <IconComp size={15} />
                    </span>
                  </div>

                  <div className="rf-card-body">
                    <h4 className="rf-item-title font-heading">{item.title}</h4>
                    <p className="rf-item-desc">{item.desc}</p>
                  </div>

                  <div className="rf-card-footer font-mono">
                    <span className="rf-footer-pill">{meta.tag}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .prof-exp-section {
          padding: 4rem 0 4.5rem;
          background-color: var(--bg-light);
          border-top: 1px solid var(--border-light);
        }

        .section-meta-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          margin-bottom: 2.25rem;
        }

        .section-meta-header .section-num {
          color: var(--accent-orange);
        }

        .section-meta-header .section-title {
          color: var(--text-dark-secondary);
        }

        .prof-exp-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 4rem;
          margin-bottom: 5rem;
        }

        /* 6DEGREESIT Card */
        .current-chapter-card {
          background: #FFFFFF;
          border-radius: var(--radius-lg);
          padding: 2.25rem 2rem;
          border: 1px solid var(--border-light);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          align-self: start;
        }

        .chapter-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--accent-orange);
          margin-bottom: 1.5rem;
        }

        .red-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-orange);
          box-shadow: 0 0 10px var(--accent-orange-glow);
        }

        .company-title {
          font-size: 2.4rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--text-dark-primary);
          line-height: 1;
        }

        .role-subtitle {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--text-dark-secondary);
          display: block;
          margin: 0.5rem 0 1.25rem;
        }

        .role-meta-info {
          font-size: 0.68rem;
          color: var(--text-dark-muted);
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
        }

        .role-summary {
          font-size: 0.9rem;
          color: var(--text-dark-secondary);
          line-height: 1.55;
        }

        /* Narrative Column */
        .narrative-heading {
          font-size: clamp(2.2rem, 4.2vw, 3.4rem);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.02em;
          color: var(--text-dark-primary);
          margin-bottom: 1.75rem;
        }

        .narrative-bio {
          font-size: 1.1rem;
          color: var(--text-dark-secondary);
          line-height: 1.6;
          margin-bottom: 3rem;
          max-width: 780px;
        }

        .capabilities-pills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border-light);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .cap-pill-item {
          background: #FFFFFF;
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.725rem;
          font-weight: 700;
          letter-spacing: 0.06em;
        }

        .cap-num {
          color: var(--accent-orange);
        }

        .cap-name {
          color: var(--text-dark-primary);
        }

        /* Role Focus Compact Bento Grid */
        .role-focus-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          margin-bottom: 1.35rem;
          padding-top: 1.75rem;
          border-top: 1px solid var(--border-light);
        }

        .rf-header-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .rf-dot-sep {
          color: var(--text-dark-muted);
        }

        .rf-count-pill {
          font-size: 0.64rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-dark-secondary);
          background: #FFFFFF;
          border: 1px solid var(--border-light);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-full);
        }

        .role-focus-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.9rem;
        }

        .rf-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 1.25rem 1.15rem;
          border: 1px solid var(--border-light);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.9rem;
          cursor: pointer;
          transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .rf-card:hover {
          transform: translateY(-2px);
          border-color: rgba(17, 17, 19, 0.18);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.07);
        }

        .rf-card.active {
          background: linear-gradient(155deg, #161619 0%, #0F0F12 100%);
          border-color: rgba(255, 255, 255, 0.12);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.18);
        }

        .rf-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .rf-num {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--accent-orange);
          background: rgba(239, 68, 35, 0.09);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-full);
        }

        .rf-card.active .rf-num {
          background: rgba(199, 232, 91, 0.15);
          color: #C7E85B;
        }

        .rf-icon-box {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          background: var(--bg-light);
          border: 1px solid var(--border-light);
          color: var(--text-dark-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }

        .rf-card.active .rf-icon-box {
          background: #C7E85B;
          border-color: #C7E85B;
          color: #111113;
          box-shadow: 0 0 14px rgba(199, 232, 91, 0.45);
        }

        .rf-card-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .rf-item-title {
          font-size: 1.05rem;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.01em;
          color: var(--text-dark-primary);
          transition: color 0.25s ease;
        }

        .rf-card.active .rf-item-title {
          color: #FFFFFF;
        }

        .rf-item-desc {
          font-size: 0.82rem;
          color: var(--text-dark-secondary);
          line-height: 1.48;
          transition: color 0.25s ease;
        }

        .rf-card.active .rf-item-desc {
          color: rgba(255, 255, 255, 0.72);
        }

        .rf-card-footer {
          padding-top: 0.65rem;
          border-top: 1px solid var(--border-light);
          display: flex;
          align-items: center;
        }

        .rf-card.active .rf-card-footer {
          border-top-color: rgba(255, 255, 255, 0.1);
        }

        .rf-footer-pill {
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-dark-muted);
          transition: color 0.25s ease;
        }

        .rf-card.active .rf-footer-pill {
          color: #C7E85B;
        }

        @media (max-width: 1024px) {
          .prof-exp-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            margin-bottom: 3.5rem;
          }

          .capabilities-pills-grid {
            grid-template-columns: 1fr;
          }

          .showcase-container {
            height: 380px;
          }

          .floating-dashboard-card {
            display: none;
          }

          .role-focus-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .prof-exp-section {
            padding: 3rem 0 3.5rem;
          }

          .section-meta-header {
            margin-bottom: 2rem;
          }

          .current-chapter-card {
            padding: 1.75rem 1.25rem;
          }

          .company-title {
            font-size: 2rem;
          }

          .narrative-heading {
            font-size: clamp(1.8rem, 6.5vw, 2.4rem);
            margin-bottom: 1.25rem;
          }

          .narrative-bio {
            font-size: 0.95rem;
            margin-bottom: 2rem;
          }

          .role-focus-header {
            flex-wrap: wrap;
          }

          .role-focus-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .rf-card {
            padding: 1.15rem 1.1rem;
          }
        }
      `}</style>
    </section>
  );
}
