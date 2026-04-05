import React, { useEffect, useRef, useState } from 'react';
import styles from './Proctor.module.css';

export default function Proctor({ onViolation }) {
  const videoRef = useRef(null);
  const [camAllowed, setCamAllowed] = useState(null);
  const [violations, setViolations] = useState([]);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [pasteCounts, setPasteCounts] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const streamRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then(stream => {
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCamAllowed(true);
      })
      .catch(() => {
        setCamAllowed(false);
        addViolation('Camera access denied');
      });
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        setTabSwitches(prev => {
          const next = prev + 1;
          addViolation(`Tab switch #${next} detected`);
          onViolation && onViolation('tab_switch', next);
          return next;
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const handlePaste = (e) => {
      const tag = e.target.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') {
        setPasteCounts(prev => {
          const next = prev + 1;
          addViolation(`Paste detected in answer box (#${next})`);
          onViolation && onViolation('paste', next);
          return next;
        });
      }
    };
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, []);

  useEffect(() => {
    const handleBlur = () => {
      addViolation('Window focus lost');
      onViolation && onViolation('focus_lost');
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, []);

  function addViolation(msg) {
    const time = new Date().toLocaleTimeString();
    setViolations(prev => [...prev.slice(-19), { msg, time }]);
  }

  const totalFlags = tabSwitches + pasteCounts + (camAllowed === false ? 1 : 0);

  return (
    <div className={styles.proctorPanel}>
      <div className={styles.header} onClick={() => setExpanded(e => !e)}>
        <div className={styles.headerLeft}>
          <div className={`${styles.statusDot} ${totalFlags > 2 ? styles.red : totalFlags > 0 ? styles.amber : styles.green}`}></div>
          <span className={styles.headerTitle}>Proctor Monitor</span>
          {totalFlags > 0 && <span className={styles.flagBadge}>{totalFlags} flag{totalFlags > 1 ? 's' : ''}</span>}
        </div>
        <span className={styles.chevron}>{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div className={styles.body}>
          <div className={styles.camWrap}>
            {camAllowed === false ? (
              <div className={styles.camDenied}>
                <span>📷</span>
                <p>Camera access denied</p>
              </div>
            ) : (
              <video ref={videoRef} autoPlay muted playsInline className={styles.video} />
            )}
            <div className={styles.camLabel}>
              <div className={styles.recDot}></div>
              LIVE
            </div>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={`${styles.statNum} ${tabSwitches > 0 ? styles.warn : ''}`}>{tabSwitches}</div>
              <div className={styles.statLabel}>Tab Switches</div>
            </div>
            <div className={styles.stat}>
              <div className={`${styles.statNum} ${pasteCounts > 0 ? styles.warn : ''}`}>{pasteCounts}</div>
              <div className={styles.statLabel}>Pastes</div>
            </div>
            <div className={styles.stat}>
              <div className={`${styles.statNum} ${camAllowed === false ? styles.warn : styles.ok}`}>
                {camAllowed === null ? '...' : camAllowed ? '✓' : '✗'}
              </div>
              <div className={styles.statLabel}>Camera</div>
            </div>
          </div>

          {violations.length > 0 && (
            <div className={styles.log}>
              <div className={styles.logTitle}>Activity Log</div>
              {violations.slice().reverse().map((v, i) => (
                <div key={i} className={styles.logItem}>
                  <span className={styles.logTime}>{v.time}</span>
                  <span className={styles.logMsg}>⚠ {v.msg}</span>
                </div>
              ))}
            </div>
          )}

          {violations.length === 0 && (
            <div className={styles.clean}>✓ No violations detected</div>
          )}
        </div>
      )}
    </div>
  );
}