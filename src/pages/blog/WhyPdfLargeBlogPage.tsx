import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Why did compression make my PDF only slightly smaller?', a: 'Structural compression removes unused objects and overhead \u2014 it can\u2019t shrink images that are legitimately needed. If scans dominate the file, the real lever is lowering the scan\u2019s resolution or compressing the images inside, ideally at scan time (150\u2013200 DPI is plenty for reading).' },
  { q: 'Is the compression safe for confidential documents?', a: 'Yes \u2014 the tool processes the file in your browser; nothing is uploaded. The same privacy reasoning applies to contracts and medical records as in the offline merging guide.' },
  { q: 'Will compression damage the text quality?', a: 'No \u2014 text is stored as text, not pixels. Removing unused objects and overhead doesn\u2019t touch glyphs, so pages look identical and remain selectable and searchable.' },
  { q: 'How small should my PDF be for email?', a: 'Most mail providers accept up to 20\u201325MB total, but anything under 10MB sails through every system including corporate filters. For web upload forms, follow their stated cap \u2014 commonly 2\u20135MB.' },
  { q: 'Can I reduce the size of a password-protected PDF?', a: 'Open tools generally can\u2019t rewrite encrypted files. Remove the password (re-save unlocked), compress, then re-protect \u2014 our Protect PDF tool handles the last step.' },
];

export function WhyPdfLargeBlogPage() {
  return (
    <BlogLayout
      title="Why Is My PDF So Large? 7 Real Causes (and How to Shrink It)"
      description="Your PDF is 50MB and you need it under 2MB. The seven actual causes of oversized PDFs — and which browser-based fixes shrink them, without uploading the file anywhere."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        The upload form wants 2MB. Your PDF is 47MB. You try an “online compressor”, get a file that’s 46.8MB, and start wondering what’s actually inside there. Sound familiar?
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        PDFs don’t get big by accident — something specific inside the file is heavy. Here are the seven real causes, ranked by how often I see them, and what genuinely shrinks each one.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">1. Scanned Pages Saved at Full Resolution (The #1 Cause)</h2>
      <p className="text-surface-500 leading-relaxed mb-4">
        A scanner or phone-scanning app saving at 300–600 DPI produces a page-image of several megabytes — multiply by forty pages and you have a 100MB “document”. The text isn’t text; every page is a photo of paper.
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        <strong>Fix:</strong> re-scan at 150–200 DPI if you can — perfectly readable and roughly a quarter of the size. If you can’t re-scan, structural compression won’t save you much; the images are legitimately the content.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">2. Embedded Images Kept at Camera Resolution</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        A Word report with five phone photos pasted in exports every photo at full 12-megapixel glory, even though each displays at 8cm wide. <strong>Fix:</strong> shrink the images before export, or extract them (<a href="/extract-images" className="text-brand-600 hover:text-brand-700">Extract Images</a>), downscale, and rebuild. On the image side, my <a href="/blog/compress-image-to-200kb" className="text-brand-600 hover:text-brand-700">target-size compression guide</a> covers the method.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">3. The Same Big Font Subset Embedded Twice</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        PDFs embed copies of the fonts they use — and merging documents from different sources often embeds overlapping subsets of the same font repeatedly. <strong>Fix:</strong> structural compression (<a href="/compress-pdf" className="text-brand-600 hover:text-brand-700">Compress PDF</a>) removes some of this redundancy. Real font deduplication needs desktop tools, but the savings here are usually modest anyway.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">4. Unused Objects and Revision Debris</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        PDFs edited many times (annotated, signed, re-saved by different tools) accumulate orphaned objects: invisible layers, leftover form data, abandoned attachments. This is the pure waste category. <strong>Fix:</strong> <a href="/compress-pdf" className="text-brand-600 hover:text-brand-700">Compress PDF</a> removes unused objects locally in your browser — often 10–30% off edited documents, and it’s the first thing to try because it never changes what readers see.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">5. Layers, Forms and Interactive Data You Didn’t Know About</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        Exported-from-CAD files, fillable government forms and design-tool exports carry optional-content layers and field data. <strong>Fix:</strong> if you only need a flat copy, print-to-PDF from any viewer produces a flattened, usually smaller document — at the cost of losing form fields.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">6. Merged Scans Duplicated Across Pages</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        Some scanners embed the same background template or watermark image into every single page instead of referencing it once. Twenty pages, twenty copies of a 300KB stamp. <strong>Fix:</strong> rerendering the document (print-to-PDF) usually deduplicates; the pages become one rendered bitmap each, which trades size against text selectability.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">7. Attachments Riding Along Inside the PDF</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        PDFs can carry file attachments inside themselves — office suites love to embed the source spreadsheet. Check your reader’s attachment panel. <strong>Fix:</strong> extract what you need, then re-save or print-to-PDF without attachments.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">My Quick Triage Routine</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li>Run <a href="/compress-pdf" className="text-brand-600 hover:text-brand-700">Compress PDF</a> first — free, instant, safe, local. If it gets you under the cap, stop.</li>
        <li>Still huge? It’s images or scans. Re-scan lower / shrink the source images / flatten via print-to-PDF.</li>
        <li>Only need some pages? <a href="/split-pdf" className="text-brand-600 hover:text-brand-700">Split</a> or <a href="/delete-pages" className="text-brand-600 hover:text-brand-700">delete pages</a> — sending 6 relevant pages instead of 60 beats any compression.</li>
        <li>Emailing sensitive content anyway? <a href="/blog/password-protect-pdf" className="text-brand-600 hover:text-brand-700">Add a password</a> after compressing.</li>
      </ul>
      <p className="text-surface-500 leading-relaxed mb-8">
        One honest warning: no tool can promise “50% smaller” for every PDF, because a PDF whose weight is real content (scans) can’t shrink without losing that content. Tools claiming magic compression upload your file and quietly downgrade image quality — check what came out before you send it. Local tools show you exactly what changed, because everything happens on your screen.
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
        <p className="text-surface-700 mb-3">Start with the safe, local pass:</p>
        <a href="/compress-pdf" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try Compress PDF Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
