import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Can I use an image as a watermark instead of text?', a: 'The current tool supports text watermarks only (custom text, opacity, size, color). For logo watermarks, the common workaround is adding the logo to the source document before exporting to PDF, or using a desktop editor for image stamps.' },
  { q: 'Will the watermark show on every page?', a: 'Yes \u2014 the text is stamped across every page of the document, rotated 45\u00b0 through the middle, which is the standard draft/confidential style.' },
  { q: 'Is the original document modified?', a: 'No \u2014 the tool creates a new watermarked copy and leaves your original file untouched on disk.' },
  { q: 'Is my document uploaded anywhere?', a: 'No. Watermarks are drawn locally by a JavaScript PDF library in your browser. The file never crosses the network \u2014 the same local-first approach as all PDFCraft tools.' },
  { q: 'Can I remove a watermark from a PDF someone sent me?', a: 'Not with this tool \u2014 and be careful: removing a watermark from someone else\u2019s document can violate copyright. If it\u2019s your own draft watermark, keep the pre-watermark original.' },
];

export function WatermarkPdfBlogPage() {
  return (
    <BlogLayout
      title="How to Add a Watermark to a PDF for Free (No Software, No Upload)"
      description="Stamp DRAFT, CONFIDENTIAL or your company name across every page of a PDF — free, browser-based, with opacity control. The file never leaves your device."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        Circulating a draft that keeps getting mistaken for the final version? Sending a confidential proposal to a prospect? Sharing sample pages from a paid course? A watermark solves all three — and it takes about ten seconds with our free <a href="/watermark-pdf" className="text-brand-600 hover:text-brand-700">Watermark PDF tool</a>.
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        No Adobe subscription, no install, no account — and because the stamping runs in your browser, contracts and internal documents never leave your device. Here’s how I use it.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Step-by-Step: Stamp Every Page</h2>

      <div className="space-y-4 mb-8">
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 1</p>
          <p className="text-sm text-surface-500">Open the <a href="/watermark-pdf" className="text-brand-600 hover:text-brand-700">Watermark PDF tool</a> and drop in your document.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 2</p>
          <p className="text-sm text-surface-500">Type the watermark text — <em>DRAFT</em>, <em>CONFIDENTIAL</em>, <em>SAMPLE</em>, your company name, or the recipient’s name (a strong deterrent against forwarding).</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 3</p>
          <p className="text-sm text-surface-500">Adjust opacity. My rule of thumb: <strong>30–50%</strong> for “visible but readable”, 10–20% for a subtle ghost mark under the text. The stamp renders at 45° across the page — the classic draft look that can’t be missed.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 4</p>
          <p className="text-sm text-surface-500">Apply and download. Every page gets stamped; the result is a brand-new PDF and your original stays untouched.</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Choosing the Right Watermark Text</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>DRAFT / REVIEW COPY</strong> — stops a draft from being mistaken for the signed final</li>
        <li><strong>CONFIDENTIAL</strong> — reminds recipients what they’re holding; pairs well with a password (<a href="/blog/password-protect-pdf" className="text-brand-600 hover:text-brand-700">guide</a>)</li>
        <li><strong>SAMPLE</strong> — course materials, preview chapters, portfolio excerpts</li>
        <li><strong>Company or recipient name</strong> — branded documents, and personalized copies that discourage re-sharing</li>
        <li><strong>© Your name + year</strong> — a light copyright notice on materials you share publicly</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Opacity Tips from Experience</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li>Text-dense pages: keep the watermark light (20–35%) or it fights the body text for attention</li>
        <li>Slide-style pages with lots of white space: 50% reads clearly without looking broken</li>
        <li>Test one page before stamping a 200-page file — what looks subtle on page 1 can be obnoxious on a dark scanned page</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Related Workflows</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li>Number the pages first, then watermark: <a href="/blog/add-page-numbers-to-pdf" className="text-brand-600 hover:text-brand-700">page numbers guide</a></li>
        <li>Merge related documents, stamp once: <a href="/blog/merge-pdf-offline" className="text-brand-600 hover:text-brand-700">offline merging guide</a></li>
        <li>Shrink the result before emailing: <a href="/blog/why-is-my-pdf-so-large" className="text-brand-600 hover:text-brand-700">PDF size guide</a></li>
      </ul>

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
        <p className="text-surface-700 mb-3">Stamp a document now?</p>
        <a href="/watermark-pdf" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try Watermark PDF Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
