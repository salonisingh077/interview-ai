const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

export async function generateQuestions(role, difficulty, count) {
  const res = await fetch(`${BACKEND_URL}/api/ai/questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role, difficulty, count })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.questions;
}

export async function evaluateAnswer(question, answer, role, difficulty) {
  const res = await fetch(`${BACKEND_URL}/api/ai/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, answer, role, difficulty })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data;
}