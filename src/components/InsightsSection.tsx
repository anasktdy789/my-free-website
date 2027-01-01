import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Search, X } from 'lucide-react';
import { BLOG_CATEGORIES, BlogCategory, BlogPost } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface InsightsSectionProps {
  posts: BlogPost[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenPost: (post: BlogPost) => void;
}

type FilterOption = BlogCategory | 'Saved';

export function InsightsSection({
  posts,
  savedIds,
  onToggleSave,
  onOpenPost,
}: InsightsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTab =
        activeFilter === 'All'
          ? true
          : activeFilter === 'Saved'
          ? savedIds.includes(post.id)
          : post.category === activeFilter;

      if (!matchesTab) return false;
      if (!normalized) return true;

      return (
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.category.toLowerCase().includes(normalized) ||
        post.topics.some((topic) => topic.toLowerCase().includes(normalized))
      );
    });
  }, [posts, activeFilter, query, savedIds]);

  const filterTabs: FilterOption[] =
    savedIds.length > 0 ? [...BLOG_CATEGORIES, 'Saved'] : BLOG_CATEGORIES;

  const resetFilters = () => {
    setActiveFilter('All');
    setQuery('');
  };

  return (
    <section
      id="insights"
      className="bg-surface py-16 md:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-brand mb-2">
            Published Essays
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-obsidian">
            SEO &amp; AI Search Research
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Practical playbooks, crawl observations, and entity-first frameworks
            written for publishers, founders, and search practitioners.
          </p>
        </div>

        {/* Interactive Filter Controls + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter essays by topic"
            className="flex items-center gap-1 p-1 rounded-xl bg-white border border-hairline overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              const label =
                tab === 'Saved' ? `Saved (${savedIds.length})` : tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-[background-color,color] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 ${
                    isActive
                      ? 'bg-obsidian text-white'
                      : 'text-ink-muted hover:text-obsidian hover:bg-surface'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-[270px] shrink-0">
            <Search
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search essays or topics..."
              aria-label="Search essays or topics"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-hairline text-sm text-obsidian placeholder:text-ink-muted/75 focus:border-brand focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded text-ink-muted hover:text-obsidian cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Essay Grid */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-hairline p-10 md:p-14 text-center">
            <p className="font-display text-lg font-semibold text-obsidian">
              No essays match your current filter.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try clearing your search or switching back to all published
              essays.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPosts.map((post) => {
              const isSaved = savedIds.includes(post.id);
              return (
                <article
                  key={post.id}
                  id={`essay-${post.id}`}
                  className="group flex flex-col bg-white rounded-2xl border border-hairline overflow-hidden transition-[border-color,transform] duration-200 hover:border-brand/40 hover:-translate-y-[2px]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenPost(post)}
                    className="block aspect-[4/3] w-full overflow-hidden bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    aria-label={`Open essay: ${post.title}`}
                  >
                    <EditorialImage
                      src={post.image}
                      alt={post.imageAlt}
                      fallbackLabel={post.category}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between p-6 md:p-7 gap-5">
                    <div>
                      {/* Clean unboxed metadata (zero pills) */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted min-w-0">
                          <span className="font-medium text-brand">
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSave(post.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${post.title} from saved list`
                              : `Save ${post.title}`
                          }
                          aria-pressed={isSaved}
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors shrink-0 cursor-pointer ${
                            isSaved
                              ? 'text-brand bg-brand-soft'
                              : 'text-ink-muted hover:text-obsidian hover:bg-surface'
                          }`}
                        >
                          <Bookmark
                            size={16}
                            strokeWidth={1.8}
                            className={isSaved ? 'fill-brand' : ''}
                          />
                        </button>
                      </div>

                      <h3 className="font-display text-xl md:text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-obsidian mb-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenPost(post)}
                          className="text-left hover:text-brand transition-colors cursor-pointer"
                        >
                          {post.title}
                        </button>
                      </h3>

                      <p className="text-[15px] leading-[1.6] text-ink-muted line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted truncate">
                        {post.topics.map((topic, index) => (
                          <span
                            key={topic}
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            {index > 0 && <span aria-hidden="true">·</span>}
                            <span>{topic}</span>
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPost(post)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Read essay</span>
                        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
