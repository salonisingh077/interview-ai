import React, { useState, useEffect, useRef } from 'react';
import styles from './Landing.module.css';

const DEMO_QUESTION = 'Explain what happens between typing a URL and seeing the page render.';
const DEMO_ANSWER = 'DNS lookup resolves the domain, browser opens a TCP connection, sends an HTTP request...';

function TerminalCard() {
  const [typed, setTyped] = useState('');
  const [showScore, setShowScore] = useState(false);
  const idxRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      idxRef.current += 1;
      setTyped(DEMO_ANSWER.slice(0, idxRef.current));
      if (idxRef.current >= DEMO_ANSWER.length) {
        clearInterval(interval);
        setTimeout(() => setShowScore(true), 400);
      }
    }, 28);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.terminal}>
      <div className={styles.terminalBar}>
        <span className={styles.dotRed}></span>
        <span className={styles.dotAmber}></span>
        <span className={styles.dotGreen}></span>
        <span className={styles.terminalTitle}>session_03.log</span>
      </div>
      <div className={styles.terminalBody}>
        <div className={styles.line}>
          <span className={styles.prompt}>Q&gt;</span>
          <span className={styles.qText}>{DEMO_QUESTION}</span>
        </div>
        <div className={styles.line}>
          <span className={styles.prompt}>A&gt;</span>
          <span className={styles.aText}>{typed}<span className={styles.cursor}>&#9608;</span></span>
        </div>
        {showScore && (
          <div className={styles.scoreLine}>
            <span className={styles.scoreTag}>SCORE</span>
            <span className={styles.scoreVal}>87/100</span>
            <span className={styles.scoreNote}>// strong on networking, light on rendering</span>
          </div>
        )}
      </div>
    </div>
  );
}

const DECK_ITEMS = [
  { idx: '01', label: 'Generate', detail: 'Role + level specific questions' },
  { idx: '02', label: 'Respond', detail: 'Speak it or type it' },
  { idx: '03', label: 'Evaluate', detail: 'Scored against real signal' },
  { idx: '04', label: 'Track', detail: 'Every run logged' },
];

export default function Landing({ onStart, onHistory }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className={`${styles.landing} ${dark ? styles.dark : styles.light}`}>
      <div className={styles.scanlines}></div>

      <nav className={styles.nav}>
        <div className={styles.logo}>interview<span className={styles.logoAccent}>_ai</span></div>
        <div className={styles.navRight}>
          <button className={styles.navLink} onClick={onHistory}>history</button>
          <button className={styles.themeToggle} onClick={() => setDark(!dark)} title="Toggle theme">
            {dark ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </button>
        </div>
      </nav>

      <div className={styles.hero}>
        <div className={styles.textSide}>
          <div className={styles.eyebrow}>// mock interview engine</div>
          <h1 className={styles.title}>
            Practice out loud.<br />Get scored like it's real.
          </h1>
          <p className={styles.sub}>
            Pick a role and a difficulty, answer by voice or by typing, and get
            a real evaluation back — strengths, gaps, and a number — instead of
            guessing how you did.
          </p>
          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={onStart}>[ start session ]</button>
            <button className={styles.btnGhost} onClick={onHistory}>view history</button>
          </div>
        </div>
        <div className={styles.illustrationSide}>
          <TerminalCard />
        </div>
      </div>

      <div className={styles.deck}>
        <div className={styles.deckLabel}>// how it runs</div>
        <div className={styles.deckRow}>
          {DECK_ITEMS.map(item => (
            <div key={item.label} className={styles.deckCard}>
              <div className={styles.deckIdx}>{item.idx}</div>
              <div className={styles.deckTitle}>{item.label}</div>
              <div className={styles.deckDetail}>{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}