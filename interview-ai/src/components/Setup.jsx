import React, { useState } from 'react';
import styles from './Setup.module.css';

const ROLES = ['Frontend Developer','Backend Developer','Full Stack Developer','Data Scientist','DevOps Engineer','Mobile Developer'];
const COUNTS = [3, 5, 7];

export default function Setup({ onStart, onBack }) {
  const [role, setRole] = useState('Frontend Developer');
  const [difficulty, setDifficulty] = useState('junior');
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    setLoading(true);
    await onStart({ role, difficulty, count });
    setLoading(false);
  };

  return (
    <div className={styles.wrap} data-theme="dark">
      <nav className={styles.nav}>
        <div className={styles.logo} onClick={onBack}>interview<span className={styles.logoAccent}>_ai</span></div>
      </nav>

      <div className={styles.center}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.dotRed}></span>
            <span className={styles.dotAmber}></span>
            <span className={styles.dotGreen}></span>
            <span className={styles.fileName}>config.json</span>
          </div>

          <div className={styles.body}>
            <div className={styles.fieldLabel}>"role":</div>
            <div className={styles.chips}>
              {ROLES.map(r => (
                <button key={r} className={`${styles.chip} ${role === r ? styles.selected : ''}`} onClick={() => setRole(r)}>{r}</button>
              ))}
            </div>

            <div className={styles.fieldLabel}>"difficulty":</div>
            <div className={styles.diffRow}>
              {[
                { val: 'junior', label: 'junior', sub: '0-2y' },
                { val: 'mid', label: 'mid', sub: '2-5y' },
                { val: 'senior', label: 'senior', sub: '5y+' },
              ].map(d => (
                <button key={d.val} className={`${styles.diffChip} ${difficulty === d.val ? styles.diffSelected : ''}`} onClick={() => setDifficulty(d.val)}>
                  <span className={styles.diffLabel}>{d.label}</span>
                  <span className={styles.diffSub}>{d.sub}</span>
                </button>
              ))}
            </div>

            <div className={styles.fieldLabel}>"question_count":</div>
            <div className={styles.chips}>
              {COUNTS.map(c => (
                <button key={c} className={`${styles.chip} ${count === c ? styles.selected : ''}`} onClick={() => setCount(c)}>{c}</button>
              ))}
            </div>
          </div>

          <div className={styles.footer}>
            <button className={styles.btnGhost} onClick={onBack}>&larr; back</button>
            <button className={styles.btnStart} onClick={handleStart} disabled={loading}>
              {loading ? 'generating...' : '[ run session ]'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}