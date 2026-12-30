import { ReactNode, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface BlogLayoutProps {
  title: string;
  /** Optional per-article meta description; also applied to document head. */
  description?: string;
  children: ReactNode;
}

export function BlogLayout({ title, description, children }: BlogLayoutProps) {
  useEffect(() => {
    document.title = `${title} | PDFCraft`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <div className="max-w-3xl mx-auto">
      <a href="/blog" className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to guides
      </a>
      <article className="prose prose-surface max-w-none">
        <h1 className="text-3xl font-bold text-surface-900 font-[family-name:var(--font-display)] mb-8">{title}</h1>
        {children}
      </article>
    </div>
  );
}
