'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { Footer } from '@/components/Footer';
import { GlyphScramble } from '@/components/GlyphScramble';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message, company: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message. Please email directly.');
        return;
      }
      setStatus('sent');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. You can email directly at ' + SITE_CONFIG.email);
    }
  };

  return (
    <>
      <section className="case-shell">
        <div className="container">
          <div style={{ maxWidth: 680, marginBottom: 48 }}>
            <div className="section-label font-mono">DIRECT DISPATCH</div>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                marginBottom: 16,
              }}
            >
              <GlyphScramble
                text="Let's build something resilient."
                delay={100}
                duration={880}
                triggerOnView={false}
              />
            </h1>
            <p style={{ fontSize: '1.04rem', color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
              Open to Senior and Staff DevOps, SRE, and Cloud Platform Engineering opportunities,
              architecture discussions, and upstream open-source collaboration.
            </p>
          </div>

          <div className="contact-grid">
            <div className="showcase-plate" style={{ padding: 26 }}>
              <div
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.74rem',
                  color: 'var(--cobalt)',
                  marginBottom: 18,
                }}
              >
                <span className="pulse-beacon" aria-hidden="true" />
                DIRECT CHANNELS
              </div>

              <div className="oss-ledger">
                <button
                  type="button"
                  onClick={copyEmail}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0',
                    borderBottom: '1px solid var(--border)',
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                      EMAIL
                    </div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{SITE_CONFIG.email}</div>
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.74rem', color: copied ? 'var(--signal-green)' : 'var(--ink-muted)' }}>
                    {copied ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Check size={14} /> Copied
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Copy size={14} /> Copy
                      </span>
                    )}
                  </span>
                </button>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                      LINKEDIN
                    </div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>Rohith Reddy Karra</div>
                  </div>
                  <ArrowUpRight size={16} color="var(--ink-muted)" />
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0',
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                      GITHUB
                    </div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>github.com/RohitKarra</div>
                  </div>
                  <ArrowUpRight size={16} color="var(--ink-muted)" />
                </a>
              </div>
            </div>

            <div className="showcase-plate" style={{ padding: 28 }}>
              {status === 'sent' ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <CheckCircle2 size={20} color="var(--signal-green)" />
                    <strong className="font-display" style={{ fontSize: '1.2rem' }}>
                      Message dispatched
                    </strong>
                  </div>
                  <p style={{ color: 'var(--ink-secondary)', marginBottom: 22 }}>
                    Thanks for reaching out—I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <label
                      htmlFor="email"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.73rem',
                        color: 'var(--ink-muted)',
                        marginBottom: 8,
                      }}
                    >
                      YOUR EMAIL
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={256}
                      placeholder="you@company.com"
                      className="input-field"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div style={{ marginBottom: 22 }}>
                    <label
                      htmlFor="message"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.73rem',
                        color: 'var(--ink-muted)',
                        marginBottom: 8,
                      }}
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={4096}
                      placeholder="Tell me about the role, system, or reliability challenge..."
                      className="input-field"
                      style={{ resize: 'vertical' }}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {status === 'error' && feedback && (
                    <p
                      role="alert"
                      style={{ color: 'var(--signal-red)', fontSize: '0.86rem', marginBottom: 16 }}
                    >
                      {feedback}
                    </p>
                  )}

                  <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                    <Send size={15} />
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
