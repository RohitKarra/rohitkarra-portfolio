'use client';

import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { Footer } from '@/components/Footer';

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
      setFeedback('Network error. You can email me directly at ' + SITE_CONFIG.email);
    }
  };

  return (
    <>
      <section style={{ padding: '64px 0 40px' }}>
        <div className="container">
          <div style={{ maxWidth: 680, marginBottom: 40 }}>
            <div className="eyebrow font-mono">DIRECT DISPATCH</div>
            <h1 className="hero-h1" style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)' }}>
              Let’s talk <span className="serif-accent">reliability</span> &amp; platforms.
            </h1>
            <p className="hero-sub" style={{ marginBottom: 0 }}>
              Open to DevOps, SRE, and Cloud Platform Engineering opportunities, architecture
              discussions, and open-source collaborations.
            </p>
          </div>

          <div className="contact-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="pillar-card">
                <div
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.75rem',
                    color: 'var(--emerald)',
                    marginBottom: 10,
                  }}
                >
                  <span className="status-dot" />
                  STATUS: ACCEPTING INQUIRIES
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Prefer email or LinkedIn? Reach out directly and I’ll typically respond within 24
                  hours.
                </p>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="pillar-card"
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Mail size={18} color="var(--amber)" />
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      EMAIL
                    </div>
                    <div style={{ fontWeight: 600 }}>{SITE_CONFIG.email}</div>
                  </div>
                </div>
                <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--emerald)' }}>
                  {copied ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Check size={14} /> Copied
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)' }}>
                      <Copy size={14} /> Copy
                    </span>
                  )}
                </span>
              </button>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pillar-card"
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <Linkedin size={18} color="var(--amber)" />
                <div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    LINKEDIN
                  </div>
                  <div style={{ fontWeight: 600 }}>Rohith Reddy Karra</div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pillar-card"
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <Github size={18} color="var(--amber)" />
                <div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    GITHUB
                  </div>
                  <div style={{ fontWeight: 600 }}>github.com/RohitKarra</div>
                </div>
              </a>
            </div>

            <div className="form-card">
              {status === 'sent' ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <CheckCircle2 size={22} color="var(--emerald)" />
                    <strong style={{ fontSize: '1.18rem' }}>Message dispatched</strong>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 22 }}>
                    Thanks for reaching out — I’ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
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

                  <div style={{ marginBottom: 20 }}>
                    <label
                      htmlFor="email"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        color: 'var(--text-muted)',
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
                      className="input-box"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label
                      htmlFor="message"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        color: 'var(--text-muted)',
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
                      placeholder="Share details on the role, platform challenge, or project..."
                      className="input-box"
                      style={{ resize: 'vertical' }}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {status === 'error' && feedback && (
                    <p
                      role="alert"
                      style={{ color: 'var(--rose)', fontSize: '0.88rem', marginBottom: 16 }}
                    >
                      {feedback}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={status === 'sending'}
                  >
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
