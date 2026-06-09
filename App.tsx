
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Youtube, Mail, ArrowUpRight, Phone, MapPin } from 'lucide-react';
import { PROJECTS, SKILLS, SOCIALS } from './constants';
import { UniverseBackground } from './components/UniverseBackground';
import { GabrielChat } from './components/GabrielChat';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const BG     = '#080808';
const TEXT   = '#F0EFE8';
const ACCENT = '#C8FF00';
const MUTED  = '#6B6B65';
const BORDER = '#1C1C1C';
const CARD   = '#0E0E0E';

// ─── Grain Overlay ────────────────────────────────────────────────────────────
const Grain = () => (
  <div style={{
    position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none', opacity: 0.04,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundSize: '256px 256px',
  }} />
);

// ─── Scroll Progress Bar ──────────────────────────────────────────────────────
const ScrollBar = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '2px',
      background: ACCENT, transformOrigin: '0%', scaleX: scrollYProgress, zIndex: 100,
    }} />
  );
};

// ─── Nav ──────────────────────────────────────────────────────────────────────
const Nav = () => (
  <nav style={{
    position: 'fixed', top: 0, left: 0, right: 0,
    padding: '1.5rem 2.5rem', display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', zIndex: 50,
  }}>
    <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.12em', color: TEXT, textTransform: 'uppercase' }}>
      GS
    </span>
    <div style={{ display: 'flex', gap: '2.5rem' }}>
      {[['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact']].map(([label, href]) => (
        <a key={label} href={href} style={{
          color: MUTED, textDecoration: 'none', fontSize: '0.75rem', letterSpacing: '0.1em',
          textTransform: 'uppercase', fontFamily: '"Space Grotesk", sans-serif',
        }}
          onMouseEnter={e => (e.currentTarget.style.color = TEXT)}
          onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
        >{label}</a>
      ))}
    </div>
  </nav>
);

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} style={{ height: '100vh', position: 'relative', overflow: 'hidden', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Bottom gradient so hero fades to solid for next section */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: `linear-gradient(to bottom, transparent, ${BG})`, pointerEvents: 'none', zIndex: 1 }} />
      <motion.div style={{ y, opacity, textAlign: 'center', padding: '0 1.5rem', position: 'relative', zIndex: 2 }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6875rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: ACCENT, marginBottom: '1.75rem' }}
        >
          Creative Technologist
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: 'clamp(4.5rem, 13vw, 12rem)',
            lineHeight: 0.88, color: TEXT, letterSpacing: '-0.03em', marginBottom: '2.5rem',
          }}
        >
          Gabriel
          <br />
          <em style={{ fontStyle: 'italic', color: ACCENT }}>Salem</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            fontFamily: '"Space Grotesk", sans-serif', color: MUTED,
            fontSize: 'clamp(0.9375rem, 2vw, 1.125rem)',
            maxWidth: '480px', margin: '0 auto', lineHeight: 1.75,
          }}
        >
          Building interfaces that think, feel, and inspire — at the edge of AI and creative technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#work" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.875rem 2rem', background: ACCENT, color: '#000',
            borderRadius: '100px', textDecoration: 'none',
            fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.04em',
          }}>
            View Work <ArrowUpRight size={15} />
          </a>
          <a href="#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.875rem 2rem', border: `1px solid ${BORDER}`, color: TEXT,
            borderRadius: '100px', textDecoration: 'none',
            fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500, fontSize: '0.875rem',
          }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#444')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = BORDER)}
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 2 }}
      >
        <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: MUTED }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{ width: '1px', height: '48px', background: `linear-gradient(to bottom, ${ACCENT}, transparent)` }}
        />
      </motion.div>

      <div style={{ position: 'absolute', bottom: '2.5rem', right: '2.5rem', zIndex: 2 }}>
        <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.1em', color: MUTED }}>Lebanon — 2025</span>
      </div>
    </section>
  );
};

// ─── Manifesto ────────────────────────────────────────────────────────────────
const VALUES = [
  { word: 'Creation',     sub: 'Building new worlds from nothing'       },
  { word: 'Innovation',   sub: 'Rethinking what already exists'         },
  { word: 'Intelligence', sub: 'Making machines understand humans'      },
  { word: 'Logic',        sub: 'Finding the pattern in the chaos'       },
  { word: 'Vision',       sub: "Seeing what isn't there yet"            },
];

const ValueSlide = ({
  word, sub, index, total, scrollYProgress,
}: { word: string; sub: string; index: number; total: number; scrollYProgress: any }) => {
  const seg  = 1 / total;
  const s    = index * seg;
  const peak = s + seg * 0.2;
  const exit = s + seg * 0.82;
  const e    = s + seg;

  const opacity    = useTransform(scrollYProgress, [s, peak, exit, e], [0, 1, 1, 0]);
  const wordY      = useTransform(scrollYProgress, [s, peak], ['72px', '0px']);
  const subOpacity = useTransform(scrollYProgress, [peak, peak + 0.04, exit, e], [0, 1, 1, 0]);

  return (
    <motion.div style={{
      opacity, position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '0 2rem', pointerEvents: 'none',
    }}>
      <motion.span style={{
        y: wordY, display: 'block',
        fontFamily: '"DM Serif Display", serif',
        fontSize: 'clamp(4rem, 14vw, 12rem)',
        color: TEXT, letterSpacing: '-0.03em', lineHeight: 1, textAlign: 'center',
      }}>
        {word}
      </motion.span>
      <motion.div style={{ opacity: subOpacity, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '1.75rem' }}>
        <div style={{ width: '40px', height: '2px', background: ACCENT }} />
        <p style={{ fontFamily: '"Space Grotesk", sans-serif', color: MUTED, fontSize: 'clamp(0.9375rem, 2vw, 1.125rem)', letterSpacing: '0.02em', textAlign: 'center', margin: 0 }}>
          {sub}
        </p>
      </motion.div>
    </motion.div>
  );
};

const Manifesto = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section ref={ref} style={{ height: `${VALUES.length * 120 + 40}vh`, position: 'relative', background: BG }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '2.5rem', left: '2.5rem', zIndex: 10 }}>
          <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', letterSpacing: '0.15em', color: BORDER }}>02 / MANIFESTO</span>
        </div>

        {VALUES.map((v, i) => (
          <ValueSlide key={v.word} word={v.word} sub={v.sub} index={i} total={VALUES.length} scrollYProgress={scrollYProgress} />
        ))}

        <div style={{ position: 'absolute', right: '2.5rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {VALUES.map((_, i) => (
            <div key={i} style={{ width: '3px', height: '3px', borderRadius: '50%', background: BORDER }} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── About ────────────────────────────────────────────────────────────────────
const About = () => (
  <section id="about" style={{ background: BG, padding: '10rem 2.5rem', borderTop: `1px solid ${BORDER}` }}>
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '5rem', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', color: ACCENT, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>01 / About</p>
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', color: TEXT, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
            I architect<br /><em style={{ color: ACCENT, fontStyle: 'italic' }}>experiences</em>
          </h2>
          <p style={{ fontFamily: '"Space Grotesk", sans-serif', color: MUTED, lineHeight: 1.85, fontSize: '0.9375rem', marginBottom: '1.25rem' }}>
            Developer, designer, and AI explorer based in Lebanon. I build things that live at the edge — where technology becomes art and logic becomes feeling.
          </p>
          <p style={{ fontFamily: '"Space Grotesk", sans-serif', color: MUTED, lineHeight: 1.85, fontSize: '0.9375rem' }}>
            My work spans interactive interfaces, AI-powered tools, and creative coding experiments — each one a small attempt to expand what's possible on screen.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: BORDER }}>
          {[
            { val: '10+', label: 'Live Projects' },
            { val: 'AI',  label: 'Focused Work'  },
            { val: 'LB',  label: 'Based'         },
            { val: '∞',   label: 'Curiosity'     },
          ].map(s => (
            <div key={s.label} style={{ background: CARD, padding: '2.5rem 2rem' }}>
              <span style={{ display: 'block', fontFamily: '"DM Serif Display", serif', fontSize: '3.25rem', color: TEXT, lineHeight: 1 }}>{s.val}</span>
              <span style={{ display: 'block', fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.6875rem', color: MUTED, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.75rem' }}>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

// ─── Work ─────────────────────────────────────────────────────────────────────
const Work = () => (
  <section id="work" style={{ background: BG, padding: '8rem 2.5rem', borderTop: `1px solid ${BORDER}` }}>
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
          <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', color: ACCENT, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>03 / Work</p>
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: TEXT, lineHeight: 0.95, letterSpacing: '-0.02em' }}>
            Selected<br />Projects
          </h2>
        </div>
        <p style={{ fontFamily: '"Space Grotesk", sans-serif', color: MUTED, maxWidth: '300px', lineHeight: 1.75, fontSize: '0.9375rem' }}>
          A curated collection of experiments, products, and ideas brought to life.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1px', background: BORDER }}>
        {PROJECTS.map((project, i) => (
          <motion.div key={project.title}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.08 }}
            style={{ background: CARD, padding: '2.5rem', position: 'relative', overflow: 'hidden' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#131313')}
            onMouseLeave={e => (e.currentTarget.style.background = CARD)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.625rem', color: MUTED, letterSpacing: '0.1em' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer"
                  style={{ color: TEXT, display: 'flex', alignItems: 'center', textDecoration: 'none', opacity: 0.3 }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0.3')}
                >
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
              {project.tags.slice(0, 2).map(tag => (
                <span key={tag} style={{
                  fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.625rem',
                  padding: '0.25rem 0.625rem', border: `1px solid ${BORDER}`,
                  borderRadius: '100px', color: MUTED, letterSpacing: '0.06em',
                }}>{tag}</span>
              ))}
            </div>

            <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.625rem', color: TEXT, letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: '0.875rem' }}>
              {project.title}
            </h3>
            <p style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.875rem', color: MUTED, lineHeight: 1.75 }}>
              {project.description}
            </p>

            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: ACCENT, transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.35s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scaleX(1)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scaleX(0)')}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Skills ───────────────────────────────────────────────────────────────────
const SkillsSection = () => (
  <section id="skills" style={{ background: BG, padding: '8rem 2.5rem', borderTop: `1px solid ${BORDER}` }}>
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: '5rem' }}>
        <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', color: ACCENT, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>04 / Skills</p>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: TEXT, lineHeight: 0.95, letterSpacing: '-0.02em' }}>
          The<br />Craft
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '4rem' }}>
        {SKILLS.map((group, gi) => (
          <motion.div key={group.name}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: gi * 0.12 }}
          >
            <h3 style={{
              fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600,
              fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: ACCENT, marginBottom: '1.75rem',
            }}>
              {group.name}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {group.skills.map((skill, si) => (
                <motion.div key={skill}
                  initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: gi * 0.12 + si * 0.06 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}
                >
                  <div style={{ width: '4px', height: '4px', background: ACCENT, borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.9375rem', color: TEXT }}>{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Contact ──────────────────────────────────────────────────────────────────
const Contact = () => (
  <section id="contact" style={{ background: BG, padding: '10rem 2.5rem 6rem', borderTop: `1px solid ${BORDER}` }}>
    <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.6rem', color: ACCENT, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          05 / Contact
        </p>
        <h2 style={{
          fontFamily: '"DM Serif Display", serif',
          fontSize: 'clamp(3rem, 9vw, 8rem)',
          color: TEXT, lineHeight: 0.9, letterSpacing: '-0.03em', marginBottom: '2.5rem',
        }}>
          Let's build<br /><em style={{ fontStyle: 'italic', color: ACCENT }}>something.</em>
        </h2>
        <p style={{ fontFamily: '"Space Grotesk", sans-serif', color: MUTED, fontSize: '1.0625rem', lineHeight: 1.8, maxWidth: '480px', margin: '0 auto 3rem' }}>
          Have an idea? A challenge? Or just want to connect — I'm always open to conversations that matter.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4.5rem' }}>
          <a href="mailto:gabriel.salem2008@outlook.com" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '1rem 2.5rem', background: ACCENT, color: '#000',
            borderRadius: '100px', textDecoration: 'none',
            fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.9375rem',
          }}>
            <Mail size={16} /> Email Me
          </a>
          <a href="tel:+96171831770" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '1rem 2rem', border: `1px solid ${BORDER}`, color: TEXT,
            borderRadius: '100px', textDecoration: 'none',
            fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500, fontSize: '0.9375rem',
          }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#444')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = BORDER)}
          >
            <Phone size={16} /> Call
          </a>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
          {[
            { icon: <Github size={18} />, href: SOCIALS.find(s => s.name === 'GitHub')?.url || '#', label: 'GitHub' },
            { icon: <Linkedin size={18} />, href: SOCIALS.find(s => s.name === 'LinkedIn')?.url || '#', label: 'LinkedIn' },
            { icon: <Youtube size={18} />, href: SOCIALS.find(s => s.name === 'YouTube')?.url || '#', label: 'YouTube' },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              color: MUTED, textDecoration: 'none',
              fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.875rem',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = TEXT)}
              onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
            >
              {s.icon} {s.label}
            </a>
          ))}
        </div>
      </motion.div>
    </div>

    <div style={{
      maxWidth: '1100px', margin: '8rem auto 0',
      paddingTop: '2rem', borderTop: `1px solid ${BORDER}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
    }}>
      <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.8125rem', color: MUTED }}>© 2025 Gabriel Salem</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <MapPin size={11} color={MUTED} />
        <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '0.625rem', color: MUTED, letterSpacing: '0.1em' }}>BEIRUT, LEBANON</span>
      </div>
    </div>
  </section>
);

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ background: BG, minHeight: '100vh', color: TEXT }}>
      <UniverseBackground />
      <Grain />
      <ScrollBar />
      <Nav />
      <Hero />
      <Manifesto />
      <About />
      <Work />
      <SkillsSection />
      <Contact />
      <GabrielChat />
    </div>
  );
}
