import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Which images get extracted?', a: 'Embedded raster images — JPGs and PNGs stored inside the PDF. Charts exported as vectors, or pages that are one big scanned image, behave differently: a scanned page is itself one image, so extraction returns the full-page scan rather than individual elements.' },
  { q: 'Is the image quality preserved?', a: 'Yes — extraction pulls out the original embedded files at their stored resolution. No re-encoding, no recompression, no watermark.' },
  { q: 'Does the PDF get uploaded anywhere?', a: 'No. The tool parses the PDF structure locally in your browser and saves each found image straight back to your disk. The document never crosses the network.' },
  { q: 'How is this different from converting the PDF to JPG?', a: 'Converting renders each page as one flat image — layout, text and pictures merged together. Extraction returns the individual pictures as separate files, at original quality. If you want page snapshots, use our PDF to JPG tool; if you want the photos inside, use extraction.' },
  { q: 'Can I extract images from a password-protected PDF?', a: 'Not while it\u2019s locked — open tools can\u2019t read the content. Unlock it with the password first (re-save an unlocked copy), then extract.' },
];

export function ExtractImagesBlogPage() {
  return (
    <BlogLayout
      title="How to Extract Images from a PDF Without Uploading It (Free & Private)"
      description="Pull the original images out of any PDF — full quality, no screenshotting — right in your browser. Free, no account, and the file never leaves your device."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        A client sends you a brochure PDF and you need the product photos. A professor’s slides contain diagrams you want for your notes. A press kit has logos locked inside a PDF. Screenshots work, but they capture the page — compression artifacts, surrounding text and all — and always at screen resolution.
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        The right way is extraction: pulling the <em>original</em> embedded image files out of the PDF at their stored quality. Our free <a href="/extract-images" className="text-brand-600 hover:text-brand-700">Extract Images tool</a> does this entirely in your browser. Here’s how.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Step-by-Step: Extract the Images</h2>

      <div className="space-y-4 mb-8">
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 1</p>
          <p className="text-sm text-surface-500">Open the <a href="/extract-images" className="text-brand-600 hover:text-brand-700">Extract Images tool</a> and drop in the PDF. It’s read locally — no upload happens.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 2</p>
          <p className="text-sm text-surface-500">The tool walks the PDF’s internal structure (its XObject resources), finds every embedded JPG and PNG, and lists them for you.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 3</p>
          <p className="text-sm text-surface-500">Save the ones you want. Each image comes out as its own file, at the exact resolution it was stored with — no quality loss, no watermarks.</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Extraction vs. Screenshots vs. Page Conversion</h2>
      <p className="text-surface-500 leading-relaxed mb-4">Three ways to get “the image”, for three different goals:</p>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Extraction (this tool):</strong> the original image file, original resolution, no context. Best for reusing photos and logos.</li>
        <li><strong>Screenshot:</strong> whatever’s on your screen, at screen resolution. Quick, but blurry when zoomed and includes surrounding layout.</li>
        <li><strong>Page rendering (<a href="/pdf-to-jpg" className="text-brand-600 hover:text-brand-700">PDF to JPG</a>):</strong> full pages as flat images. Best when you need the whole page look — slides, layouts, signed pages — not the individual pictures.</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Why Some PDFs Don’t Behave</h2>
      <p className="text-surface-500 leading-relaxed mb-4">A little PDF anatomy explains the edge cases:</p>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Scanned documents</strong> are usually one image per page — extraction returns those full-page scans, which is technically correct but rarely what you wanted</li>
        <li><strong>Vector graphics</strong> (charts drawn as shapes, not images) aren’t images at all — render the page to JPG instead</li>
        <li><strong>Reused images</strong> appear once in the file even if shown on ten pages — you’ll get one copy, which is a feature, not a bug</li>
        <li><strong>Compressed image streams</strong> from unusual PDF generators occasionally come out with odd color profiles — open and re-save them in any image editor if colors look off</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Privacy Note</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        PDFs full of embedded photos tend to be exactly the files you can’t hand to a random website: press kits under embargo, medical illustrations, client photography. That’s why extraction here runs on your machine — the PDF is parsed by JavaScript in your browser tab and the images are written straight back to your disk. The same local-first approach applies to all <a href="/" className="text-brand-600 hover:text-brand-700">PDFCraft tools</a>.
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
        <p className="text-surface-700 mb-3">Got a PDF full of images?</p>
        <a href="/extract-images" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try Extract Images Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
