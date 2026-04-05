import React from 'react';
import styles from './Results.module.css';

export default function Results({ config, results, violations = [], onRetry, onHistory }) {
  const avg = Math.round(results.reduce((a, r) => a + r.score, 0) / results.length);
  const grade = avg >= 90 ? '🏆 Outstanding' : avg >= 75 ? '⭐ Strong Performance' : avg >= 60 ? '👍 Good Effort' : avg >= 40 ? '📚 Needs Improvement' : '💪 Keep Practicing';
  const cls = s => s >= 75 ? styles.high : s >= 50 ? styles.mid : styles.low;

  const tabCount = violations.filter(v => v.type === 'tab_switch').length;
  const pasteCount = violations.filter(v => v.type === 'paste').length;
  const focusCount = violations.filter(v => v.type === 'focus_lost').length;

  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <div className={styles.logo} onClick={onRetry}><span>Interview</span>AI</div>
        <button className={styles.navLink} onClick={onHistory}>History</button>
      </nav>
      <div className={styles.inner}>
        <div className={styles.top}>
          <h2>Interview Complete!</h2>
          <p>{config.role} · {config.difficulty} · {results.length} questions</p>
          <div className={styles.scoreRing}>
            <div className={styles.bigNum}>{avg}</div>
            <div className={styles.scoreLabel}>OVERALL</div>
          </div>
          <div className={styles.grade}>{grade}</div>
        </div>

        {/* Proctoring Report */}
        <div className={styles.proctorSummary}>
          <div className={styles.proctorTitle}>🔍 Proctoring Report</div>
          {violations.length === 0 ? (
            <div className={`${styles.proctorVerdict} ${styles.pass}`}>
              ✓ Clean session — no violations detected
            </div>
          ) : (
            <>
              <div className={styles.proctorStats}>
                <div className={styles.proctorStat}>
                  <span className={styles.proctorNum}>{tabCount}</span>
                  <span className={styles.proctorLabel}>Tab Switches</span>
                </div>
                <div className={styles.proctorStat}>
                  <span className={styles.proctorNum}>{pasteCount}</span>
                  <span className={styles.proctorLabel}>Paste Events</span>
                </div>
                <div className={styles.proctorStat}>
                  <span className={styles.proctorNum}>{focusCount}</span>
                  <span className={styles.proctorLabel}>Focus Lost</span>
                </div>
              </div>
              <div className={`${styles.proctorVerdict} ${violations.length > 3 ? styles.fail : styles.warn}`}>
                {violations.length > 3 ? '🚨 High risk of cheating detected' : '⚠ Minor suspicious activity noted'}
              </div>
            </>
          )}
        </div>

        {/* Per question results */}
        <div className={styles.list}>
          {results.map((r, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.itemHeader}>
                <div className={styles.itemQ}>{r.question}</div>
                <div className={`${styles.itemScore} ${cls(r.score)}`}>{r.score}/100</div>
              </div>
              <div className={styles.itemFeedback}>{r.feedback?.summary}</div>
              <div className={styles.barWrap}>
                <div className={styles.barFill} style={{ width: `${r.score}%`, background: r.score>=75?'var(--green)':r.score>=50?'var(--amber)':'var(--red)' }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={onRetry}>Try Again</button>
          <button className={styles.btnGhost} onClick={onHistory}>View History</button>
        </div>
      </div>
    </div>
  );
}