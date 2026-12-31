'use client';

import * as React from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';

const INQUIRY_TOPICS = [
  'Full-Stack Web Application',
  'AI & RAG Integration',
  'Backend API & Database',
  'Engineering Role / Collaboration',
  'General Inquiry',
] as const;

const TIMELINE_OPTIONS = [
  'Flexible / Exploring',
  'Within 2–4 weeks',
  '1–3 months',
  'Ongoing collaboration',
] as const;

/**
 * Interactive inquiry composer matching the reference contact form card.
 * Validates user input and opens a structured mailto draft with clipboard fallback.
 */
export function ContactForm({ initialService }: { initialService?: string }) {
  const defaultTopic = React.useMemo(() => {
    if (initialService === 'ai-rag-systems') return 'AI & RAG Integration';
    if (initialService === 'backend-api-databases') return 'Backend API & Database';
    return 'Full-Stack Web Application';
  }, [initialService]);

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [topic, setTopic] = React.useState<string>(defaultTopic);
  const [timeline, setTimeline] = React.useState<string>(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [submittedText, setSubmittedText] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief note about your project.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = `[Portfolio Inquiry] ${topic} — ${name.trim()}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topic}`,
      `Timeline: ${timeline}`,
      '',
      'Details:',
      message.trim(),
    ];
    const body = bodyLines.join('\n');
    setSubmittedText(`Subject: ${subject}\n\n${body}`);

    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="bg-white rounded-[18px] p-6 sm:p-8 shadow-sm border border-[#e4e4e7]/60">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="font-sans text-[13px] font-medium text-[#3f3f46]"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="h-11 rounded-[10px] bg-[#fafafa] border border-[#e4e4e7] px-3.5 font-sans text-[14px] text-[#18181b] placeholder:text-[#a1a1aa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181b]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="font-sans text-[13px] font-medium text-[#3f3f46]"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="h-11 rounded-[10px] bg-[#fafafa] border border-[#e4e4e7] px-3.5 font-sans text-[14px] text-[#18181b] placeholder:text-[#a1a1aa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181b]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-topic"
              className="font-sans text-[13px] font-medium text-[#3f3f46]"
            >
              Project type
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="h-11 rounded-[10px] bg-[#fafafa] border border-[#e4e4e7] px-3.5 font-sans text-[14px] text-[#18181b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181b]"
            >
              {INQUIRY_TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-timeline"
              className="font-sans text-[13px] font-medium text-[#3f3f46]"
            >
              Target timeline
            </label>
            <select
              id="contact-timeline"
              name="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="h-11 rounded-[10px] bg-[#fafafa] border border-[#e4e4e7] px-3.5 font-sans text-[14px] text-[#18181b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181b]"
            >
              {TIMELINE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="font-sans text-[13px] font-medium text-[#3f3f46]"
          >
            Tell me about your project or role
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your requirements, core features, technical context, and goals..."
            className="rounded-[10px] bg-[#fafafa] border border-[#e4e4e7] p-3.5 font-sans text-[14px] text-[#18181b] placeholder:text-[#a1a1aa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181b] resize-y"
          />
        </div>

        <p className="font-mono text-[11px] leading-[1.55] text-[#71717a]">
          Pricing depends on project scope—determined by requirements, complexity, features, and
          technical specifications.
        </p>

        {error ? (
          <div
            role="alert"
            className="rounded-[10px] bg-red-50 border border-red-200 px-3.5 py-2.5 font-sans text-[13px] text-red-700"
          >
            {error}
          </div>
        ) : null}

        <div className="flex justify-end">
          <ActionButton
            type="submit"
            variant="dark"
            size="lg"
            icon={<Send className="w-3.5 h-3.5" aria-hidden="true" />}
            className="w-full sm:w-auto"
          >
            Send message
          </ActionButton>
        </div>

        {submittedText ? (
          <div
            role="status"
            className="rounded-[12px] bg-white border border-[#e4e4e7] p-4 flex flex-col gap-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                Email draft prepared for {SITE_CONFIG.email}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#52525b] hover:text-[#18181b] px-2 py-1 rounded bg-[#f4f4f5] border border-[#e4e4e7]"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#2563eb]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    Copy message
                  </>
                )}
              </button>
            </div>
            <p className="font-sans text-[13px] text-[#52525b]">
              If your mail client did not open automatically, copy the summary above and send it
              directly to{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="underline text-[#18181b] font-medium"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}
