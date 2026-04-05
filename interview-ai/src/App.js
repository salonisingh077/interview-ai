import React, { useState } from 'react';
import Landing from './components/Landing';
import Setup from './components/Setup';
import Interview from './components/Interview';
import Results from './components/Results';
import History from './components/History';
import { generateQuestions } from './api';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [config, setConfig] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [results, setResults] = useState([]);
  const [violations, setViolations] = useState([]);

  const handleStart = async ({ role, difficulty, count }) => {
    const cfg = { role, difficulty, count };
    setConfig(cfg);
    const qs = await generateQuestions(role, difficulty, count);
    setQuestions(qs);
    setScreen('interview');
  };

  const handleFinish = (res, viols) => {
    setResults(res);
    setViolations(viols || []);
    saveHistory(config, res, viols);
    setScreen('results');
  };

  const saveHistory = (cfg, res, viols = []) => {
    const avg = Math.round(res.reduce((a, r) => a + r.score, 0) / res.length);
    const h = JSON.parse(localStorage.getItem('iaiHistory') || '[]');
    h.unshift({
      role: cfg.role,
      difficulty: cfg.difficulty,
      count: cfg.count,
      score: avg,
      violations: viols.length,
      date: new Date().toISOString()
    });
    localStorage.setItem('iaiHistory', JSON.stringify(h.slice(0, 50)));
  };

  return (
    <>
      {screen === 'landing' && <Landing onStart={() => setScreen('setup')} onHistory={() => setScreen('history')} />}
      {screen === 'setup' && <Setup onStart={handleStart} onBack={() => setScreen('landing')} />}
      {screen === 'interview' && config && <Interview config={config} questions={questions} onFinish={handleFinish} />}
      {screen === 'results' && config && <Results config={config} results={results} violations={violations} onRetry={() => setScreen('setup')} onHistory={() => setScreen('history')} />}
      {screen === 'history' && <History onBack={() => setScreen('landing')} onNewInterview={() => setScreen('setup')} />}
    </>
  );
}