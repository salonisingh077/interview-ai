import React, { useState, useEffect } from 'react';
import styles from './History.module.css';

export default function History({ onBack, onNewInterview }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem('iaiHistory') || '[]');
    setHistory(h);
  }, []);

  const clearHistory = () => {
    if (window.confirm('Clear all interview history?')) {
      localStorage.removeItem('iaiHistory');
      setHistory([]);
    }
  };

  const cls = s => s >= 75 ? styles.high : s >= 50 ? styles.mid : styles.low;

  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <div className={styles.logo} onClick={onBack}><span>Interview</span>AI</div>
        <button className={styles.navLink} onClick={onNewInterview}>New Interview</button>
      </nav>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2>Interview History</h2>
          {history.length > 0 && <button className={styles.clearBtn} onClick={clearHistory}>Clear All</button>}
        </div>
        {history.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📋</div>
            <p>No interviews yet.</p>
            <p className={styles.emptyHint}>Start your first mock interview to see your history here.</p>
            <button className={styles.btnPrimary} onClick={onNewInterview}>Start Practicing</button>
          </div>
        ) : (
          <div className={styles.list}>
            {history.map((item, i) => (
              <div key={i} className={styles.item}>
                <div className={`${styles.score} ${cls(item.score)}`}>{item.score}</div>
                <div className={styles.info}>
                  <div className={styles.role}>{item.role}</div>
                  <div className={styles.meta}>{item.difficulty} · {item.count} questions</div>
                </div>
                <div className={styles.date}>{new Date(item.date).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
