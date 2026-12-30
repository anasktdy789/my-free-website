import { useCallback, useEffect, useState } from 'react';
import { BLOG_POSTS, BlogPost } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InsightsSection } from './components/InsightsSection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { AboutProofSection } from './components/AboutProofSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { ContactFooter } from './components/ContactFooter';
import { ArticleModal } from './components/ArticleModal';

const STORAGE_KEY = 'anaskoncepts_saved_essays_v1';

function readSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [savedIds, setSavedIds] = useState<string[]>(() => readSavedIds());
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [savedIds]);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const featuredPost =
    BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];

  const selectedIndex = selectedPost
    ? BLOG_POSTS.findIndex((post) => post.id === selectedPost.id)
    : -1;
  const prevPost = selectedIndex > 0 ? BLOG_POSTS[selectedIndex - 1] : null;
  const nextPost =
    selectedIndex >= 0 && selectedIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[selectedIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-canvas text-obsidian flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero featuredPost={featuredPost} onOpenPost={setSelectedPost} />

        <InsightsSection
          posts={BLOG_POSTS}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpenPost={setSelectedPost}
        />

        <CapabilitiesBento />

        <AboutProofSection />

        <ProcessFaqSection />

        <ContactFooter />
      </main>

      {selectedPost && (
        <ArticleModal
          post={selectedPost}
          isSaved={savedIds.includes(selectedPost.id)}
          onToggleSave={toggleSave}
          onClose={() => setSelectedPost(null)}
          prevPost={prevPost}
          nextPost={nextPost}
          onSelectPost={setSelectedPost}
        />
      )}
    </div>
  );
}
