# Interview AI

A mock interview tool I built to practice technical interviews — 
it asks you questions, listens to your answers, and tells you 
how you did.

## Live Demo
https://interview-ai-flax-eight.vercel.app

## Backend
https://github.com/salonisingh077/interview-ai-backend

## What it does
- Pick a role (Frontend, Backend, etc.) and difficulty level
- Get AI-generated questions for that role
- Answer by typing or speaking out loud
- Get a score and feedback on your answer
- Webcam and tab-switch monitoring during the session
- All sessions saved to a database

## Built with
React.js, Node.js, Express, MongoDB, Groq API, Vercel, Render

## Run locally
1. Clone both repos (frontend + backend)
2. Add your Groq API key and MongoDB URI to backend `.env`
3. Run `npm install` and `npm start` in both folders