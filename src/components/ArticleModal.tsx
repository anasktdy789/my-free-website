import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Link2,
  X,
} from 'lucide-react';
import { BlogPost } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface ArticleModalProps {
  post: BlogPost;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  prevPost: BlogPost | null;
  nextPost: BlogPost | null;
  onSelectPost: (post: BlogPost) => void;
}

export function ArticleModal({
  post,
  isSaved,
  onToggleSave,
  onClose,
  prevPost,
  nextPost,
  onSelectPost,
}: ArticleModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copiedKey, setCopiedKey] = useState<'link' | string | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [post.id]);

  const copyText = (value: string, key: 'link' | string) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B0B10]/70 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={scrollContainerRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[780px] max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-white sm:rounded-2xl rounded-t-2xl border border-hairline shadow-2xl"
      >
        {/* Sticky Reader Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 md:px-8 h-14 bg-white/92 backdrop-blur-md border-b border-hairline">
          <div className="flex items-center gap-2 text-xs text-ink-muted min-w-0 truncate">
            <span className="font-medium text-brand whitespace-nowrap">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{post.date}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline whitespace-nowrap">
              {post.readTime}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(post.id)}
              aria-label={isSaved ? 'Remove essay from saved list' : 'Save essay'}
              className={`inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-brand-soft border-brand/30 text-brand'
                  : 'bg-white border-hairline text-ink-muted hover:text-obsidian'
              }`}
            >
              <Bookmark
                size={14}
                strokeWidth={1.8}
                className={isSaved ? 'fill-brand text-brand' : ''}
              />
              <span className="hidden sm:inline">
                {isSaved ? 'Saved' : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                copyText(
                  `${post.title} — AnasKoncepts (${window.location.origin}/#essay-${post.id})`,
                  'link'
                )
              }
              aria-label="Copy essay citation link"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium border border-hairline bg-white text-ink-muted hover:text-obsidian transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedKey === 'link' ? (
                <>
                  <Check size={14} className="text-brand" />
                  <span className="hidden sm:inline text-brand">Copied</span>
                </>
              ) : (
                <>
                  <Link2 size={14} strokeWidth={1.8} />
                  <span className="hidden sm:inline">Cite</span>
                </>
              )}
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-hairline bg-white text-obsidian hover:bg-surface transition-colors cursor-pointer"
            >
              <X size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Cover Image */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-surface">
          <EditorialImage
            src={post.image}
            alt={post.imageAlt}
            fallbackLabel={post.category}
          />
        </div>

        {/* Article Body */}
        <article className="px-5 py-8 md:px-10 md:py-10">
          <h2
            id="article-modal-title"
            className="font-display text-2xl sm:text-3xl md:text-[34px] font-semibold leading-[1.15] tracking-[-0.025em] text-obsidian"
          >
            {post.title}
          </h2>

          <p className="mt-4 text-base md:text-[17px] leading-[1.65] text-ink-muted max-w-[65ch]">
            {post.excerpt}
          </p>

          {/* Subtle surface takeaway callout (no thick left border) */}
          <div className="mt-7 p-5 rounded-xl bg-brand-soft/65 border border-brand/15 max-w-[65ch]">
            <p className="text-xs font-semibold text-brand mb-1.5">
              Core Takeaway
            </p>
            <p className="text-[15px] leading-relaxed text-obsidian font-medium">
              {post.takeaway}
            </p>
          </div>

          <div className="mt-8 space-y-8 max-w-[65ch]">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-display text-xl font-semibold tracking-tight text-obsidian mb-3">
                  {section.heading}
                </h3>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15.5px] leading-[1.72] text-[#272733]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 pl-5 list-disc marker:text-brand">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-[15px] leading-[1.65] text-[#272733] pl-1"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {section.afterParagraphs && (
                  <div className="mt-4 space-y-4">
                    {section.afterParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] leading-[1.72] text-[#272733]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {section.codeSnippet && (
                  <div className="mt-5 rounded-xl overflow-hidden bg-obsidian border border-hairline-dark">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-hairline-dark">
                      <span className="font-mono text-xs text-white/75">
                        {section.codeSnippet.label}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(section.codeSnippet!.code, section.heading)
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedKey === section.heading ? (
                          <>
                            <Check size={13} className="text-[#DFAC95]" />
                            <span className="text-[#DFAC95]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed text-[#E4E4F2]">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Unboxed Topics */}
          <div className="mt-10 pt-6 border-t border-hairline flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            <span className="font-medium text-obsidian">Topics:</span>
            {post.topics.map((topic, i) => (
              <span key={topic} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">·</span>}
                <span>{topic}</span>
              </span>
            ))}
          </div>

          {/* Previous / Next Essay Navigation */}
          <div className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevPost ? (
              <button
                type="button"
                onClick={() => onSelectPost(prevPost)}
                className="group p-4 rounded-xl border border-hairline hover:border-brand/40 hover:bg-surface text-left transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted mb-1">
                  <ArrowLeft size={13} />
                  Previous essay
                </span>
                <p className="font-display text-sm font-semibold text-obsidian group-hover:text-brand transition-colors line-clamp-2">
                  {prevPost.title}
                </p>
              </button>
            ) : (
              <div />
            )}

            {nextPost ? (
              <button
                type="button"
                onClick={() => onSelectPost(nextPost)}
                className="group p-4 rounded-xl border border-hairline hover:border-brand/40 hover:bg-surface text-left sm:text-right transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted mb-1 sm:justify-end">
                  Next essay
                  <ArrowRight size={13} />
                </span>
                <p className="font-display text-sm font-semibold text-obsidian group-hover:text-brand transition-colors line-clamp-2">
                  {nextPost.title}
                </p>
              </button>
            ) : (
              <div />
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
