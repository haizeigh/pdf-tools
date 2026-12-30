import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Is offline merging really possible in a browser?', a: 'Yes. The Merge PDF tool loads a JavaScript library (pdf-lib) into the page, reads your files from disk into browser memory, and assembles the merged file locally. No byte of your documents touches a network connection — you can disconnect from the internet after the page loads and merging still works.' },
  { q: 'Is there a file size limit?', a: 'No artificial limits. The practical ceiling is your device\u2019s memory: merging twenty 2-page contracts is instant, while fifty 500MB scans may strain an older phone. On a normal laptop, hundreds of megabytes go through fine.' },
  { q: 'Will merging degrade the quality of my pages?', a: 'No. Merging copies pages as-is into a new document — no re-rendering, no recompression. Scans stay at their original resolution.' },
  { q: 'How is this different from the regular online merge guide?', a: 'Functionally the same tool — this guide is written from the privacy angle: when the documents are sensitive (contracts, medical results, financial statements) and you simply don\u2019t want them leaving your device. See also our general merge PDF guide.' },
  { q: 'Do I need to install anything or create an account?', a: 'No. The tool is a web page that runs in any modern browser. No installation, no sign-up, no email, no watermark on the output.' },
];

export function MergeOfflineBlogPage() {
  return (
    <BlogLayout
      title="How to Merge PDF Files Without Uploading (100% Offline in Your Browser)"
      description="Combine PDF files offline, entirely in your browser. A privacy-first merge method for contracts, medical records and financial documents — nothing ever leaves your device."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        Most “merge PDF” websites work the same way: your documents travel to a server, get merged there, and a copy comes back. For a shopping list that’s fine. For an employment contract, a medical report or a bank statement, handing the file to a stranger’s server is exactly what you don’t want.
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        There is a better way: merge the files <strong>inside your own browser</strong>, with no network involved at all. This guide shows the method I use for sensitive documents, step by step.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Why “Offline” Merging Matters</h2>
      <p className="text-surface-500 leading-relaxed mb-4">
        When you merge documents, you’re usually merging the <em>sensitive</em> documents in your life — that’s just when people need one file instead of five. The privacy math is simple:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li>Upload-based tools: your file crosses the internet, sits on someone else’s disk, and depends on their retention policy and security</li>
        <li>Browser-based tools: the file is read into memory by JavaScript on your machine and never sent anywhere — you can watch it work with your Wi-Fi switched off</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Step-by-Step: Merge Offline with PDFCraft</h2>

      <div className="space-y-4 mb-8">
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 1</p>
          <p className="text-sm text-surface-500">Open the <a href="/merge-pdf" className="text-brand-600 hover:text-brand-700">Merge PDF tool</a>. The page loads a local PDF library — once loaded, no further connection is needed.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 2</p>
          <p className="text-sm text-surface-500">Drag your PDF files into the upload area. They’re read straight from your disk into the browser — up to 20 files at a time.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 3</p>
          <p className="text-sm text-surface-500">Drag to arrange the order — the merged document follows exactly the order you set.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 4</p>
          <p className="text-sm text-surface-500">Click merge. Everything happens on your CPU; the result downloads automatically as a single PDF.</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-brand-50 border border-brand-200 mb-8">
        <p className="text-sm text-brand-800">
          <strong>Proof it’s offline:</strong> load the page, then switch your Wi-Fi off. The tool still merges perfectly — because your files were never part of any network conversation.
        </p>
      </div>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">What You Can Merge This Way</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Contracts and NDAs</strong> — legal documents are the classic case for keeping files local</li>
        <li><strong>Medical records</strong> — combine scan results, prescriptions and referral letters for one doctor visit</li>
        <li><strong>Financial statements</strong> — monthly statements into a yearly pack for your accountant</li>
        <li><strong>Application bundles</strong> — CV, certificates and portfolio into a single attachment</li>
        <li><strong>Scanned multi-part documents</strong> — merge scans before running them through the <a href="/pdf-ocr" className="text-brand-600 hover:text-brand-700">PDF OCR tool</a> to make the whole bundle searchable</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">How It Works Under the Hood</h2>
      <p className="text-surface-500 leading-relaxed mb-8">
        The tool uses <a href="https://github.com/Hopding/pdf-lib" className="text-brand-600 hover:text-brand-700">pdf-lib</a>, an open-source JavaScript library, served once as part of the page. Your browser reads each PDF, parses its internal page tree, and writes a brand-new PDF that references the original page data. Nothing is re-encoded, so quality is bit-for-bit identical — and because the library runs in a sandbox inside your browser, it can’t reach the network even if it wanted to.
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
        <p className="text-surface-700 mb-3">Ready to merge — privately?</p>
        <a href="/merge-pdf" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try the Offline Merge Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
