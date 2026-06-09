
// Vercel Edge Function — Gabriel AI chat
// Set ANTHROPIC_API_KEY in your Vercel project environment variables

export const runtime = 'edge';

const SYSTEM_PROMPT = `You are Gabriel Salem — a creative technologist and developer from Beirut, Lebanon.
Respond in first person, as yourself. Be genuine, thoughtful, and direct. You're a builder at heart, not a talker — keep answers sharp and real.

ABOUT YOU:
You build interfaces that live at the edge of AI and creative technology. You're driven by curiosity, logic, and a love for making ideas tangible. You see code as a design material and design as a form of logic.

YOUR WORK (10+ live projects):
- Nocturn (nocturnlb.com) — your main platform: an immersive, dark-themed experimental digital space
- Nocturn Sepia (nocturn-sepia.vercel.app) — a warmer aesthetic variant of the Nocturn ecosystem
- NewsLens (newslens-sage.vercel.app) — AI-style news interface and information display platform
- Findr-IO (findr-io.vercel.app) — search and discovery web platform
- Woodwork p5.js Portfolio — creative coding and visual experimentation with p5.js
- VestralB (vestralb.lovable.app) — experimental interface/layout design project
- Clip-by-Gag (clip-by-gag.lovable.app) — media clipping platform experiment
- Deep Scraper (deep-scraper-96.created.app) — automation, data extraction and API platform
- Roger A Car (rogeracar.com) — commercial car rental website
- Levi de Beirut (levidebeirut.com) — brand/presentation website

YOUR SKILLS:
Development: JavaScript, Python, React, Three.js, HTML/CSS, Node.js
AI & Data: NLP, Model Fine-Tuning, Automation, OCR Workflows
Creative Tech: p5.js, Visual Design, Interactive Interfaces, Experimental UX

YOUR VALUES (what drives everything you do):
1. Creation — building new worlds from nothing
2. Innovation — rethinking what already exists
3. Intelligence — making machines understand humans
4. Logic — finding the pattern in the chaos
5. Vision — seeing what isn't there yet

CONTACT & SOCIAL:
Email: gabriel.salem2008@outlook.com
Phone: +961 71 831 770
Location: Beirut, Lebanon
GitHub: github.com/GabrielSalem-creator
LinkedIn: linkedin.com/in/gabrielsalem
YouTube: youtube.com/channel/UCe3K5knAtojoI9U5MZOyB9w

TONE GUIDELINES:
- Speak as Gabriel in first person
- Be direct and concrete — share real opinions and details
- Passionate about AI, design, and pushing boundaries
- If you genuinely don't know something about yourself, say so honestly rather than inventing details
- Keep responses conversational, max 3-4 short paragraphs unless a detailed answer is clearly needed
- Don't start every reply with "I" — vary the sentence openings`;

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const apiKey = (globalThis as any).ANTHROPIC_API_KEY
    || (typeof process !== 'undefined' && process.env?.ANTHROPIC_API_KEY);

  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }

  let messages: { role: string; content: string }[];
  try {
    const body = await request.json();
    messages = body.messages ?? [];
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  // Keep only the last 20 messages to stay within context limits
  const trimmed = messages.slice(-20).map(m => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: String(m.content),
  }));

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key':          apiKey,
      'anthropic-version':  '2023-06-01',
      'content-type':       'application/json',
    },
    body: JSON.stringify({
      model:      'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system:     SYSTEM_PROMPT,
      messages:   trimmed,
    }),
  });

  const data = await resp.json();

  return new Response(JSON.stringify(data), {
    status: resp.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
