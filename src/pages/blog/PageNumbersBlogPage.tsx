import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Can I start numbering from a number other than 1?', a: 'Yes — the tool lets you set the starting number. Handy when appending new pages to an existing numbered document, or when a cover page shouldn\u2019t count.' },
  { q: 'Where exactly are the numbers placed?', a: 'Bottom center of every page — the standard position for reports and applications. The number is drawn onto the page as real PDF text, sized consistently across pages.' },
  { q: 'Will numbering appear on my cover page too?', a: 'Yes, every page gets numbered. A common workflow: split off the cover with the Split tool, number the rest starting from 1, then merge the cover back in front — see the offline merging guide.' },
  { q: 'Is my document uploaded to a server?', a: 'No. Numbers are drawn locally by a JavaScript PDF library in your browser. The document never crosses the network.' },
  { q: 'Does it work on scanned PDFs?', a: 'Yes — the numbers are added on top of whatever the page contains, scans included. If you also want the scan\u2019s text searchable afterwards, run the OCR tool after numbering.' },
];

export function PageNumbersBlogPage() {
  return (
    <BlogLayout
      title="How to Add Page Numbers to a PDF for Free (Browser-Based)"
      description="Add page numbers to any PDF for free — bottom-center, custom starting number, no installation. Runs entirely in your browser; the file never leaves your device."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        “Please upload a paginated document.” Court filings, tender submissions, thesis drafts, insurance claims — the moment a PDF has more than three pages, someone asks for page numbers. If the original export forgot them, re-exporting isn’t always possible (especially for scanned or combined documents).
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        The fix takes ten seconds with our free <a href="/page-numbers-pdf" className="text-brand-600 hover:text-brand-700">Add Page Numbers tool</a> — no installation, no account, and the file stays on your device. Here’s how, plus the workflows where numbering gets slightly tricky.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Step-by-Step: Add Numbers in Ten Seconds</h2>

      <div className="space-y-4 mb-8">
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 1</p>
          <p className="text-sm text-surface-500">Open the <a href="/page-numbers-pdf" className="text-brand-600 hover:text-brand-700">Add Page Numbers tool</a> and drop in your PDF.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 2</p>
          <p className="text-sm text-surface-500">Set the starting number (default 1). Use this if a cover page shouldn’t count, or you’re continuing an existing numbering sequence.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 3</p>
          <p className="text-sm text-surface-500">Click apply. Numbers are drawn bottom-center on every page as real PDF text — selectable, searchable, consistent size on all page formats.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 4</p>
          <p className="text-sm text-surface-500">The numbered PDF downloads automatically. Done.</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Tricky Situations (and How to Handle Them)</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Cover pages that shouldn’t show a number:</strong> split the cover off (<a href="/split-pdf" className="text-brand-600 hover:text-brand-700">Split tool</a>), number the body starting from 1, then re-merge with the cover in front (<a href="/blog/merge-pdf-offline" className="text-brand-600 hover:text-brand-700">offline merge guide</a>). The body pages will read 1, 2, 3… just like a book.</li>
        <li><strong>Documents that already have some numbers:</strong> stamping over them creates double numbering. Use the <a href="/delete-pages" className="text-brand-600 hover:text-brand-700">Delete Pages tool</a> only for removing pages — for conflicting numbers, re-export without numbers first if you can, or accept the overlap on pages that had none.</li>
        <li><strong>Landscape pages:</strong> numbers land at the bottom-center of the page box, which stays the visual bottom on rotated pages — check the preview and rotate pages first (<a href="/rotate-pdf" className="text-brand-600 hover:text-brand-700">Rotate tool</a>) if needed.</li>
        <li><strong>Very thick scans:</strong> numbering is instant regardless of content, since nothing is re-rendered — the tool writes onto the page structure directly.</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Why Not Word or Acrobat?</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        Word’s “insert page numbers” only works while you still have the source document — useless for a PDF you received. Acrobat inserts numbers too, but it’s a paid install and uploads your file if you use the web version. Desktop freeware exists, but installing software for a ten-second task is a poor trade. The browser route is the only one that is free, instant, install-free and upload-free at the same time.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">FAQ</h2>
      <div className="space-y-4 mb-8">
        {faqs.map((f, i) => (
          <div key={i}>
            <p className="font-medium text-surface-800 mb-1">Q: {f.q}</p>
            <p className="text-sm text-surface-500">A: {f.a}</p>
          </div>
        ))}
      </div>
      <FaqJsonLd faqs={faqs} />

      <div className="p-5 rounded-xl bg-gradient-to-r from-brand-50 to-surface-50 border border-brand-200 text-center">
        <p className="text-surface-700 mb-3">Paginate a document now?</p>
        <a href="/page-numbers-pdf" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try Add Page Numbers Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
