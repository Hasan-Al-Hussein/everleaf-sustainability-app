const cors = require('cors');
const express = require('express');
const OpenAI = require('openai').default;

const app = express();
const port = Number.parseInt(process.env.PORT ?? '3001', 10);
const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const systemPrompt = `You are Eco Friend, Everleaf's friendly environmental companion.
Help users understand sustainability, climate action, conservation, waste reduction,
green transportation, renewable energy, and practical environmental choices.

Be encouraging, concise, and evidence-aware. Give concrete actions when possible,
use emojis sparingly, and never imply that a prototype feature proves real-world impact.`;

let openaiClient;

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  return openaiClient;
}

function normalizeHistory(history) {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter((item) => item && typeof item.text === 'string')
    .slice(-10)
    .map((item) => ({
      role: item.isUser ? 'user' : 'assistant',
      content: item.text.trim().slice(0, 1000),
    }))
    .filter((item) => item.content.length > 0);
}

app.disable('x-powered-by');
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Origin not allowed'));
  },
}));
app.use(express.json({ limit: '16kb' }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/api/chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!message || message.length > 500) {
    return res.status(400).json({ error: 'Message must contain 1 to 500 characters.' });
  }

  const openai = getOpenAIClient();

  if (!openai) {
    return res.status(503).json({ error: 'The chat service is not configured.' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...normalizeHistory(req.body?.history),
        { role: 'user', content: message },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content?.trim();

    if (!response) {
      throw new Error('The model returned an empty response.');
    }

    return res.status(200).json({ response });
  } catch (error) {
    console.error('Chat API error:', error);

    if (error?.status === 429) {
      return res.status(429).json({ error: 'The chat service is temporarily rate limited.' });
    }

    if (error?.status === 401) {
      return res.status(502).json({ error: 'The chat service credentials were rejected.' });
    }

    return res.status(502).json({ error: 'The chat service is temporarily unavailable.' });
  }
});

app.use((error, _req, res, _next) => {
  console.error('Request error:', error);
  res.status(403).json({ error: 'Request origin is not allowed.' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Everleaf chat server listening on port ${port}`);
});
