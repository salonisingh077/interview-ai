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
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <div className={styles.logo} onClick={onBack}><span>Interview</span>AI</div>
      </nav>
      <div className={styles.center}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h2>Configure Your Interview</h2>
            <p>Select your role and difficulty to begin</p>
          </div>
          <div className={styles.sectionLabel}>Select Role</div>
          <div className={styles.chips}>
            {ROLES.map(r => (
              <button key={r} className={`${styles.chip} ${role === r ? styles.selected : ''}`} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
          <div className={styles.sectionLabel}>Difficulty Level</div>
          <div className={styles.diffGrid}>
            {[{val:'junior',label:'Junior',sub:'0–2 years',color:'var(--green)'},{val:'mid',label:'Mid-Level',sub:'2–5 years',color:'var(--amber)'},{val:'senior',label:'Senior',sub:'5+ years',color:'var(--red)'}].map(d => (
              <button key={d.val} className={`${styles.diffChip} ${difficulty === d.val ? styles[d.val] : ''}`} onClick={() => setDifficulty(d.val)}>
                <div className={styles.diffLabel} style={{color: difficulty===d.val ? d.color : 'var(--muted)'}}>{d.label}</div>
                <div className={styles.diffSub}>{d.sub}</div>
              </button>
            ))}
          </div>
          <div className={styles.sectionLabel}>Number of Questions</div>
          <div className={styles.chips}>
            {COUNTS.map(c => (
              <button key={c} className={`${styles.chip} ${count === c ? styles.selected : ''}`} onClick={() => setCount(c)}>{c} questions</button>
            ))}
          </div>
          <div className={styles.footer}>
            <button className={styles.btnGhost} onClick={onBack}>← Back</button>
            <button className={styles.btnStart} onClick={handleStart} disabled={loading}>
              {loading ? 'Generating questions...' : 'Begin Interview →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
