const API_KEY = process.env.REACT_APP_ANTHROPIC_API_KEY;
const API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function callClaude(prompt) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

export async function generateQuestions(role, difficulty, count) {
  const prompt = `You are an expert technical interviewer. Generate exactly ${count} interview questions for a ${difficulty}-level ${role} position.
Return ONLY a JSON array, no markdown, no explanation:
[{"q":"question text","topic":"topic name"},...]
Make questions realistic, technical, and appropriate for the level. Mix conceptual and practical questions.`;
  const text = await callClaude(prompt);
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}

export async function evaluateAnswer(question, answer, role, difficulty) {
  const prompt = `You are an expert technical interviewer evaluating a ${difficulty}-level ${role} candidate.

Question: "${question}"
Candidate's Answer: "${answer}"

Evaluate and return ONLY valid JSON (no markdown):
{"score":75,"summary":"2 sentence feedback","strengths":["s1","s2"],"improvements":["i1","i2"]}

score: 0-100. summary: concise honest feedback. strengths: 1-3 items. improvements: 1-3 items.`;
  const text = await callClaude(prompt);
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}