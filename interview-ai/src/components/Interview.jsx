import React, { useState, useRef } from 'react';
import { evaluateAnswer } from '../api';
import Proctor from './Proctor';
import styles from './Interview.module.css';

export default function Interview({ config, questions, onFinish }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [recording, setRecording] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [violations, setViolations] = useState([]);
  const recognitionRef = useRef(null);

  const handleViolation = (type, count) => {
    setViolations(prev => [...prev, { type, count, time: new Date().toLocaleTimeString() }]);
  };

  const q = questions[currentQ];
  const isLast = currentQ === questions.length - 1;

  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const utter = new SpeechSynthesisUtterance(q.q);
    utter.rate = 0.9;
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const toggleRecording = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Speech recognition not supported. Please type your answer.'); return; }
    if (recording) { recognitionRef.current?.stop(); setRecording(false); return; }
    const r = new SR();
    r.continuous = true; r.interimResults = true;
    r.onresult = e => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; setAnswer(t); };
    r.onend = () => setRecording(false);
    r.start();
    recognitionRef.current = r;
    setRecording(true);
  };

  const handleSubmit = async () => {
    if (!answer.trim()) { alert('Please provide an answer before submitting.'); return; }
    if (recording) toggleRecording();
    setLoading(true);
    try {
      const result = await evaluateAnswer(q.q, answer, config.role, config.difficulty);
      setFeedback(result);
      setResults(prev => [...prev, { question: q.q, answer, score: result.score, feedback: result }]);
    } catch { alert('Error evaluating answer. Please try again.'); }
    setLoading(false);
  };

  const handleNext = () => {
    if (isLast) {
      onFinish(results, violations);
    } else {
      setCurrentQ(c => c + 1);
      setAnswer('');
      setFeedback(null);
    }
  };

  const scoreClass = s => s >= 75 ? styles.high : s >= 50 ? styles.mid : styles.low;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.metaTag}>{config.role}</span>
          <span className={styles.metaTag}>{config.difficulty}</span>
        </div>
        <div className={styles.dots}>
          {questions.map((_, i) => (
            <div key={i} className={`${styles.dot} ${i < currentQ ? styles.done : i === currentQ ? styles.active : ''}`}></div>
          ))}
        </div>
      </div>

      <div className={styles.bodyLayout}>
        {/* Main interview area */}
        <div className={styles.body}>
          <div className={styles.questionCard}>
            <div className={styles.qLabel}><span className={styles.qNum}>{currentQ + 1}</span> Question</div>
            <div className={styles.qText}>{q.q}</div>
            <button className={`${styles.speakBtn} ${speaking ? styles.speaking : ''}`} onClick={handleSpeak}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
              {speaking ? 'Stop' : 'Read aloud'}
            </button>
          </div>

          <div className={styles.answerArea}>
            <div className={styles.answerLabel}>Your Answer</div>
            <textarea value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer here, or use voice recording below..." disabled={!!feedback} />
            <div className={styles.answerActions}>
              <button className={`${styles.recordBtn} ${recording ? styles.recording : ''}`} onClick={toggleRecording} disabled={!!feedback}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>
                {recording ? 'Stop Recording' : 'Record Answer'}
              </button>
              {!feedback && (
                <button className={styles.submitBtn} onClick={handleSubmit} disabled={loading || !!feedback}>
                  {loading ? 'Evaluating...' : 'Evaluate Answer →'}
                </button>
              )}
            </div>
          </div>

          {loading && (
            <div className={styles.evalLoading}>
              <div className={styles.spinner}></div>
              Evaluating your answer with AI...
            </div>
          )}

          {feedback && (
            <div className={styles.feedbackCard}>
              <div className={styles.feedbackHeader}>
                <div className={styles.feedbackTitle}>Evaluation</div>
                <div className={`${styles.scoreCircle} ${scoreClass(feedback.score)}`}>{feedback.score}</div>
              </div>
              <p className={styles.feedbackText}>{feedback.summary}</p>
              <div className={styles.tags}>
                {(feedback.strengths || []).map(s => <span key={s} className={`${styles.tag} ${styles.strength}`}>✓ {s}</span>)}
                {(feedback.improvements || []).map(i => <span key={i} className={`${styles.tag} ${styles.improve}`}>↑ {i}</span>)}
              </div>
              <div className={styles.nextRow}>
                <button className={styles.nextBtn} onClick={handleNext}>
                  {isLast ? 'See Results →' : 'Next Question →'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Proctor sidebar */}
        <div className={styles.proctorSide}>
          <Proctor onViolation={handleViolation} />
        </div>
      </div>
    </div>
  );
}