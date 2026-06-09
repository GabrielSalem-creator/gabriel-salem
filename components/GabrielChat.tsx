
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';

const ACCENT  = '#C8FF00';
const BG      = '#0E0E0E';
const BORDER  = '#1C1C1C';
const MUTED   = '#6B6B65';
const TEXT    = '#F0EFE8';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const STARTERS = [
  "What are you building right now?",
  "Tell me about your approach to design.",
  "What's Nocturn?",
  "How do you use AI in your work?",
];

const TypingDots = () => (
  <div style={{ display: 'flex', gap: '4px', padding: '4px 0' }}>
    {[0, 1, 2].map(i => (
      <motion.div
        key={i}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }}
        style={{ width: 5, height: 5, borderRadius: '50%', background: MUTED }}
      />
    ))}
  </div>
);

export const GabrielChat = () => {
  const [open, setOpen]       = useState(false);
  const [msgs, setMsgs]       = useState<Message[]>([]);
  const [input, setInput]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, loading]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;
    setInput('');
    setError('');

    const next: Message[] = [...msgs, { role: 'user', content }];
    setMsgs(next);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok) throw new Error(`${res.status}`);
      const data = await res.json();
      const reply = data?.content?.[0]?.text || data?.choices?.[0]?.message?.content || '...';
      setMsgs([...next, { role: 'assistant', content: reply }]);
    } catch (e) {
      setError('Could not reach Gabriel AI — make sure ANTHROPIC_API_KEY is set in your deployment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 300 }}>
        {/* Pulse ring */}
        {!open && (
          <motion.div
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: ACCENT, pointerEvents: 'none',
            }}
          />
        )}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(o => !o)}
          style={{
            width: 52, height: 52, borderRadius: '50%',
            background: open ? '#1a1a1a' : ACCENT,
            border: open ? `1px solid ${BORDER}` : 'none',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', zIndex: 1,
          }}
        >
          {open
            ? <X size={20} color={TEXT} />
            : <Sparkles size={20} color="#000" />
          }
        </motion.button>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', bottom: '5.5rem', right: '2rem', zIndex: 299,
              width: 'min(380px, calc(100vw - 2rem))',
              height: 520,
              background: BG, border: `1px solid ${BORDER}`,
              borderRadius: '16px', display: 'flex', flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1rem 1.25rem', borderBottom: `1px solid ${BORDER}`,
              display: 'flex', alignItems: 'center', gap: '0.75rem',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: `linear-gradient(135deg, ${ACCENT}33, ${ACCENT}11)`,
                border: `1px solid ${ACCENT}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontFamily: '"DM Serif Display", serif', fontSize: '0.875rem', color: ACCENT }}>G</span>
              </div>
              <div>
                <p style={{ margin: 0, fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, fontSize: '0.875rem', color: TEXT }}>
                  Gabriel AI
                </p>
                <p style={{ margin: 0, fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', color: MUTED, letterSpacing: '0.1em' }}>
                  TRAINED ON MY STORY
                </p>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT }} />
                <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.55rem', color: MUTED }}>ONLINE</span>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {/* Intro */}
              {msgs.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                  <div style={{
                    background: '#141414', borderRadius: '12px 12px 12px 4px',
                    padding: '0.875rem 1rem', maxWidth: '85%',
                  }}>
                    <p style={{ margin: 0, fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.875rem', color: TEXT, lineHeight: 1.65 }}>
                      Hey — I'm Gabriel. Ask me anything about my work, skills, or what I'm building. I'll give you the real answer.
                    </p>
                  </div>

                  {/* Starter chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.875rem' }}>
                    {STARTERS.map(s => (
                      <button key={s} onClick={() => send(s)} style={{
                        fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.6875rem',
                        padding: '0.35rem 0.75rem', border: `1px solid ${BORDER}`,
                        borderRadius: '100px', background: 'transparent', color: MUTED,
                        cursor: 'pointer',
                      }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.color = ACCENT; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = MUTED; }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex',
                    justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div style={{
                    background: m.role === 'user' ? ACCENT : '#141414',
                    color: m.role === 'user' ? '#000' : TEXT,
                    borderRadius: m.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                    padding: '0.75rem 1rem',
                    maxWidth: '82%',
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: '0.875rem',
                    lineHeight: 1.65,
                    fontWeight: m.role === 'user' ? 600 : 400,
                  }}>
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ background: '#141414', borderRadius: '12px 12px 12px 4px', padding: '0.75rem 1rem' }}>
                    <TypingDots />
                  </div>
                </motion.div>
              )}

              {error && (
                <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.625rem', color: '#ff4444', textAlign: 'center', lineHeight: 1.6 }}>
                  {error}
                </p>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '0.75rem', borderTop: `1px solid ${BORDER}`, display: 'flex', gap: '0.5rem' }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
                placeholder="Ask Gabriel anything..."
                style={{
                  flex: 1, background: '#141414', border: `1px solid ${BORDER}`,
                  borderRadius: '8px', padding: '0.625rem 0.875rem',
                  fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.875rem',
                  color: TEXT, outline: 'none',
                }}
                onFocus={e => (e.target.style.borderColor = ACCENT + '66')}
                onBlur={e => (e.target.style.borderColor = BORDER)}
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                style={{
                  width: 38, height: 38, borderRadius: '8px',
                  background: input.trim() && !loading ? ACCENT : '#1a1a1a',
                  border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'default',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  transition: 'background 0.2s',
                }}
              >
                <Send size={15} color={input.trim() && !loading ? '#000' : MUTED} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
