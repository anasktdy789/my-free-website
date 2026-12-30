import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT } from '../data/content';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(CONTACT.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      setSubmitted(false);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(
      `AnasKoncepts Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className="bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="rounded-2xl bg-obsidian text-white p-7 sm:p-10 md:p-14 border border-hairline-dark">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Direct Contact CTAs */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8 min-w-0">
                <div>
                  <p className="text-sm font-medium text-[#DFAC95] mb-3 tracking-[0.01em]">
                    Contact
                  </p>
                  <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
                    Have an SEO or AI search topic to explore?
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.65] text-white/75 tracking-[0.008em] max-w-[46ch]">
                    Reach out for technical SEO audits, editorial
                    collaborations, or guest essays. Email or WhatsApp gets the
                    fastest response.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={CONTACT.mailtoHref}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                      <span>Email Directly</span>
                    </a>

                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-lg bg-obsidian-surface border border-white/15 hover:border-white/35 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <MessageCircle
                        size={16}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span>WhatsApp Chat</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 py-2 text-sm text-white/80 hover:text-white transition-colors cursor-pointer max-w-full"
                    aria-label="Copy email address"
                  >
                    <span className="font-mono text-xs sm:text-sm break-all text-left">
                      {CONTACT.email}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#DFAC95] shrink-0">
                      {copied ? (
                        <>
                          <Check size={14} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Minimal Validated Inquiry Form */}
              <div className="lg:col-span-6 min-w-0">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl bg-obsidian-surface border border-hairline-dark p-6 md:p-7 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-white/80 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="Alex Rivera"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B10] border border-hairline-dark text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-white/80 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="alex@company.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B10] border border-hairline-dark text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-white/80 mb-1.5"
                    >
                      What would you like to discuss?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="Share your site, topic, or question..."
                      className="w-full p-3.5 rounded-lg bg-[#0B0B10] border border-hairline-dark text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs text-rose-300 font-medium"
                    >
                      {error}
                    </p>
                  )}

                  {submitted && (
                    <p
                      role="status"
                      className="text-xs text-[#ECCBB9] font-medium"
                    >
                      Opening your email client with a pre-filled draft to{' '}
                      {CONTACT.email}.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-obsidian hover:bg-white/90 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                    <span>Compose Message</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-hairline bg-canvas">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-display font-semibold text-obsidian">
              {CONTACT.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>SEO &amp; AI Search Publication</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a href="#insights" className="hover:text-obsidian transition-colors">
              Insights
            </a>
            <a
              href="#capabilities"
              className="hover:text-obsidian transition-colors"
            >
              Capabilities
            </a>
            <a href="#about" className="hover:text-obsidian transition-colors">
              About
            </a>
            <a href="#process" className="hover:text-obsidian transition-colors">
              Process
            </a>
            <span className="tabular-nums">
              © {new Date().getFullYear()} {CONTACT.brand}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
