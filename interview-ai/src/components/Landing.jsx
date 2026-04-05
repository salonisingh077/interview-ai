import React, { useState, useEffect } from 'react';
import styles from './Landing.module.css';

function AIIllustration({ dark }) {
  return (
    <svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" className={styles.illustration}>
      {/* Table */}
      <rect x="60" y="280" width="400" height="12" rx="6" fill={dark ? '#2a2a4a' : '#c8c0e8'} />
      <rect x="100" y="290" width="20" height="60" rx="4" fill={dark ? '#1e1e3a' : '#b8b0d8'} />
      <rect x="400" y="290" width="20" height="60" rx="4" fill={dark ? '#1e1e3a' : '#b8b0d8'} />

      {/* Screen on table */}
      <rect x="200" y="210" width="120" height="75" rx="8" fill={dark ? '#1a1a30' : '#e8e4f8'} stroke={dark ? '#4a3fa0' : '#9b8fd4'} strokeWidth="2"/>
      <rect x="208" y="218" width="104" height="52" rx="4" fill={dark ? '#0d0d1f' : '#d4cef0'}/>
      <rect x="215" y="225" width="60" height="4" rx="2" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <rect x="215" y="233" width="45" height="3" rx="2" fill={dark ? '#4a3fa0' : '#a78bfa'}/>
      <rect x="215" y="240" width="52" height="3" rx="2" fill={dark ? '#4a3fa0' : '#a78bfa'}/>
      <rect x="215" y="247" width="38" height="3" rx="2" fill={dark ? '#4a3fa0' : '#a78bfa'}/>
      <rect x="215" y="254" width="50" height="3" rx="2" fill={dark ? '#4a3fa0' : '#a78bfa'}/>
      <rect x="250" y="285" width="20" height="8" rx="2" fill={dark ? '#2a2a4a' : '#c8c0e8'}/>
      <rect x="230" y="292" width="60" height="4" rx="2" fill={dark ? '#2a2a4a' : '#c8c0e8'}/>

      {/* AI Robot (left) */}
      {/* Robot body */}
      <rect x="95" y="170" width="90" height="110" rx="12" fill={dark ? '#1e1e3a' : '#ddd8f5'}/>
      <rect x="105" y="180" width="70" height="50" rx="8" fill={dark ? '#0d0d1f' : '#c8c0e8'}/>
      {/* Robot screen face */}
      <rect x="112" y="187" width="56" height="36" rx="4" fill={dark ? '#6c5ce7' : '#7c6dfa'} opacity="0.3"/>
      {/* Robot eyes */}
      <circle cx="127" cy="200" r="7" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <circle cx="153" cy="200" r="7" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <circle cx="127" cy="200" r="3" fill="white"/>
      <circle cx="153" cy="200" r="3" fill="white"/>
      {/* Animated glow on eyes */}
      <circle cx="127" cy="200" r="9" fill="none" stroke={dark ? '#6c5ce7' : '#7c6dfa'} strokeWidth="1.5" opacity="0.5"/>
      <circle cx="153" cy="200" r="9" fill="none" stroke={dark ? '#6c5ce7' : '#7c6dfa'} strokeWidth="1.5" opacity="0.5"/>
      {/* Robot mouth */}
      <rect x="120" y="212" width="40" height="5" rx="2.5" fill={dark ? '#4a3fa0' : '#9b8fd4'}/>
      {/* Robot head */}
      <rect x="108" y="140" width="64" height="55" rx="14" fill={dark ? '#2a2a4a' : '#e8e4f8'}/>
      <rect x="115" y="148" width="50" height="35" rx="8" fill={dark ? '#1a1a30' : '#d4cef0'}/>
      {/* Antenna */}
      <rect x="138" y="125" width="4" height="18" rx="2" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <circle cx="140" cy="122" r="6" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <circle cx="140" cy="122" r="3" fill="white"/>
      {/* Robot arms */}
      <rect x="70" y="175" width="28" height="14" rx="7" fill={dark ? '#2a2a4a' : '#c8c0e8'}/>
      <rect x="182" y="175" width="28" height="14" rx="7" fill={dark ? '#2a2a4a' : '#c8c0e8'}/>
      {/* Robot tie/badge */}
      <rect x="132" y="245" width="16" height="22" rx="3" fill={dark ? '#6c5ce7' : '#7c6dfa'} opacity="0.7"/>
      <text x="140" y="260" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">AI</text>

      {/* Speech bubble from robot */}
      <rect x="175" y="95" width="130" height="42" rx="10" fill={dark ? '#2a2a4a' : '#e8e4f8'} stroke={dark ? '#4a3fa0' : '#9b8fd4'} strokeWidth="1.5"/>
      <polygon points="185,137 175,147 200,137" fill={dark ? '#2a2a4a' : '#e8e4f8'}/>
      <text x="240" y="113" textAnchor="middle" fontSize="9" fill={dark ? '#a78bfa' : '#6c5ce7'} fontWeight="600">Tell me about</text>
      <text x="240" y="126" textAnchor="middle" fontSize="9" fill={dark ? '#a78bfa' : '#6c5ce7'} fontWeight="600">your experience</text>

      {/* Human candidate (right) */}
      {/* Body */}
      <rect x="335" y="185" width="80" height="95" rx="10" fill={dark ? '#2a2a4a' : '#ddd8f5'}/>
      {/* Shirt collar */}
      <polygon points="360,185 375,210 390,185" fill={dark ? '#1a1a30' : '#c8c0e8'}/>
      {/* Tie */}
      <polygon points="372,195 375,230 378,195" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      {/* Head */}
      <ellipse cx="375" cy="155" rx="32" ry="36" fill={dark ? '#3d2b1f' : '#f5dcc8'}/>
      {/* Hair */}
      <ellipse cx="375" cy="122" rx="32" ry="14" fill={dark ? '#1a0f0a' : '#4a3020'}/>
      <rect x="343" y="122" width="64" height="16" rx="4" fill={dark ? '#1a0f0a' : '#4a3020'}/>
      {/* Eyes */}
      <ellipse cx="363" cy="152" rx="5" ry="6" fill={dark ? '#1a0f0a' : '#2a1a0a'}/>
      <ellipse cx="387" cy="152" rx="5" ry="6" fill={dark ? '#1a0f0a' : '#2a1a0a'}/>
      <circle cx="364" cy="151" r="2" fill="white"/>
      <circle cx="388" cy="151" r="2" fill="white"/>
      {/* Nose */}
      <ellipse cx="375" cy="163" rx="3" ry="2" fill={dark ? '#c49a6c' : '#d4956a'} opacity="0.5"/>
      {/* Smile */}
      <path d="M 365 172 Q 375 180 385 172" stroke={dark ? '#8b5e3c' : '#a0704a'} strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Arms */}
      <rect x="310" y="190" width="28" height="14" rx="7" fill={dark ? '#2a1a0a' : '#e8c4a0'}/>
      <rect x="412" y="190" width="28" height="14" rx="7" fill={dark ? '#2a1a0a' : '#e8c4a0'}/>

      {/* Speech bubble from human */}
      <rect x="215" y="55" width="120" height="42" rx="10" fill={dark ? '#1e3a2a' : '#e4f5ea'} stroke={dark ? '#2d6a4f' : '#52b788'} strokeWidth="1.5"/>
      <polygon points="330,80 345,90 325,97" fill={dark ? '#1e3a2a' : '#e4f5ea'}/>
      <text x="275" y="73" textAnchor="middle" fontSize="9" fill={dark ? '#52b788' : '#2d6a4f'} fontWeight="600">3 years in React</text>
      <text x="275" y="86" textAnchor="middle" fontSize="9" fill={dark ? '#52b788' : '#2d6a4f'} fontWeight="600">& Node.js dev...</text>

      {/* Floating score badge */}
      <rect x="390" y="120" width="68" height="36" rx="10" fill={dark ? '#1a3a1a' : '#dcfce7'} stroke={dark ? '#22c55e' : '#16a34a'} strokeWidth="1.5"/>
      <text x="424" y="135" textAnchor="middle" fontSize="9" fill={dark ? '#22c55e' : '#16a34a'} fontWeight="600">Score</text>
      <text x="424" y="150" textAnchor="middle" fontSize="14" fill={dark ? '#22c55e' : '#16a34a'} fontWeight="800">92%</text>

      {/* Floating particles */}
      <circle cx="80" cy="80" r="3" fill={dark ? '#6c5ce7' : '#7c6dfa'} opacity="0.6"/>
      <circle cx="450" cy="60" r="4" fill={dark ? '#06b6d4' : '#0891b2'} opacity="0.5"/>
      <circle cx="480" cy="200" r="3" fill={dark ? '#a78bfa' : '#7c6dfa'} opacity="0.4"/>
      <circle cx="60" cy="250" r="5" fill={dark ? '#6c5ce7' : '#a78bfa'} opacity="0.3"/>

      {/* AI label above robot */}
      <rect x="108" y="58" width="64" height="22" rx="6" fill={dark ? '#6c5ce7' : '#7c6dfa'}/>
      <text x="140" y="73" textAnchor="middle" fontSize="10" fill="white" fontWeight="700">AI RECRUITER</text>
    </svg>
  );
}

export default function Landing({ onStart, onHistory }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className={`${styles.landing} ${dark ? styles.dark : styles.light}`}>
      {/* Background effects */}
      <div className={styles.bgEffects}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.gridBg}></div>
      </div>

      {/* Top nav */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoAccent}>Interview</span>AI
        </div>
        <button className={styles.themeToggle} onClick={() => setDark(!dark)} title="Toggle theme">
          {dark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
      </nav>

      {/* Main content */}
      <div className={styles.main}>
        {/* Left — text content */}
        <div className={styles.textSide}>
          <div className={styles.badge}>
            <span className={styles.dot}></span>
            AI-Powered Mock Interviews
          </div>
          <h1 className={styles.title}>
            Ace Your Next<br />
            <span className={styles.gradient}>Tech Interview</span>
          </h1>
          <p className={styles.sub}>
            Practice with real-world questions, get instant AI feedback, and track your improvement — all in one place.
          </p>
          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={onStart}>
              Start Practicing
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className={styles.btnGhost} onClick={onHistory}>View History</button>
          </div>
          <div className={styles.features}>
            {[
              { icon: '🎤', label: 'Voice Input', desc: 'Speak naturally' },
              { icon: '🤖', label: 'AI Feedback', desc: 'Instant scoring' },
              { icon: '📊', label: 'Reports', desc: 'Track progress' },
              { icon: '🏆', label: 'History', desc: 'Past interviews' },
            ].map(f => (
              <div key={f.label} className={styles.feat}>
                <div className={styles.featIcon}>{f.icon}</div>
                <div className={styles.featLabel}>{f.label}</div>
                <div className={styles.featDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — illustration */}
        <div className={styles.illustrationSide}>
          <AIIllustration dark={dark} />
        </div>
      </div>
    </div>
  );
}