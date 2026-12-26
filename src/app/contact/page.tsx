'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { DecoderText } from '@/components/DecoderText';
import { Divider } from '@/components/Divider';
import { ChamferButton } from '@/components/ChamferButton';
import { Footer } from '@/components/Footer';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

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
        setFeedback(data.error || 'Could not send message. Please email me directly below.');
        return;
      }
      setStatus('sent');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. You can reach me directly via email or LinkedIn below.');
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-form">
        <h1
          style={{
            fontSize: 'var(--fontSizeH3)',
            fontWeight: 500,
            color: 'var(--textTitle)',
            marginBottom: 24,
          }}
        >
          <DecoderText text="Say hello" delay={120} />
        </h1>

        <div style={{ marginBottom: 42 }}>
          <Divider visible notchWidth={88} />
        </div>

        {status === 'sent' ? (
          <div
            style={{
              padding: 28,
              borderRadius: 12,
              border: '1px solid color-mix(in srgb, var(--primary) 45%, transparent)',
              background: 'color-mix(in srgb, var(--backgroundLight) 85%, transparent)',
              marginBottom: 36,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <CheckCircle2 size={22} color="var(--primary)" />
              <strong style={{ fontSize: '1.15rem', color: 'var(--textTitle)' }}>
                Message received
              </strong>
            </div>
            <p style={{ color: 'var(--textBody)', lineHeight: 1.6, marginBottom: 20 }}>
              Thanks for reaching out — I’ll get back to you soon. You can also connect directly on
              LinkedIn or email me at{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="inline-link">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <ChamferButton onClick={() => setStatus('idle')} secondary icon="arrow">
              Send another message
            </ChamferButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginBottom: 44 }}>
            {/* Honeypot anti-spam field */}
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

            <div className="field-group">
              <label htmlFor="email" className="field-label font-mono">
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={256}
                autoComplete="email"
                placeholder="you@company.com"
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="message" className="field-label font-mono">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={4096}
                placeholder="Tell me about the role, system, or reliability problem you're working on..."
                className="field-input field-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {status === 'error' && feedback && (
              <p
                role="alert"
                style={{
                  color: 'var(--error)',
                  fontSize: '0.9rem',
                  marginBottom: 20,
                }}
              >
                {feedback}
              </p>
            )}

            <ChamferButton type="submit" icon="send" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </ChamferButton>
          </form>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 12,
            borderTop: '1px solid var(--surfaceBorder)',
            paddingTop: 28,
          }}
        >
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1px solid var(--surfaceBorder)',
              fontSize: '0.88rem',
              color: 'var(--textBody)',
            }}
          >
            <Mail size={16} color="var(--primary)" />
            <span>Email</span>
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1px solid var(--surfaceBorder)',
              fontSize: '0.88rem',
              color: 'var(--textBody)',
            }}
          >
            <Linkedin size={16} color="var(--primary)" />
            <span>LinkedIn</span>
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1px solid var(--surfaceBorder)',
              fontSize: '0.88rem',
              color: 'var(--textBody)',
            }}
          >
            <Github size={16} color="var(--primary)" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div style={{ marginTop: 48, width: '100%' }}>
        <Footer />
      </div>
    </div>
  );
}
