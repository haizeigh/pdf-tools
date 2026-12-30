import { BlogLayout } from './BlogLayout';
import { FaqJsonLd } from './FaqJsonLd';

const faqs = [
  { q: 'Is RC4 128-bit encryption strong enough?', a: 'It stops casual readers, printing and casual copy-paste — adequate for everyday document hygiene like CVs and internal reports. It is not military-grade: modern tools can break RC4 given time and intent. For high-stakes documents, use a service that supports AES-256, and share the password through a different channel than the file itself.' },
  { q: 'Can I remove the password later?', a: 'Yes — anyone who knows the password can open and re-save the document without it, using any standard PDF reader that supports saving. The encryption is portable and doesn\u2019t tie the file to this site.' },
  { q: 'Is my document uploaded to a server?', a: 'No. The protection runs in your browser with a small encryption library loaded with the page. Your file is read, encrypted locally, and handed back — it never crosses the network.' },
  { q: 'What if I forget the password?', a: 'There is no recovery. The password is the key — without it the content is unreadable. Keep a copy in a password manager before you encrypt.' },
  { q: 'Will the password-protected PDF open everywhere?', a: 'Yes. Password-based PDF encryption is a standard feature supported by Adobe Reader, macOS Preview, browser viewers and phone PDF apps. Recipients just type the password when opening.' },
];

export function PasswordProtectBlogPage() {
  return (
    <BlogLayout
      title="How to Password-Protect a PDF Without Installing Software"
      description="Add a password to any PDF for free, right in your browser — no Adobe subscription, no installation, and the file never leaves your device."
    >
      <p className="text-surface-500 leading-relaxed mb-6">
        Sending a PDF with private information — a contract, a payslip, a scanned ID — deserves a password. The default advice is “use Adobe Acrobat”, which means a subscription for a task that takes ten seconds. You don’t need it.
      </p>
      <p className="text-surface-500 leading-relaxed mb-8">
        Our free <a href="/protect-pdf" className="text-brand-600 hover:text-brand-700">Protect PDF tool</a> adds password encryption right in your browser — no install, no account, and the document never leaves your device. Here’s how to use it, plus what the protection does and doesn’t guarantee.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Step-by-Step: Add a Password</h2>

      <div className="space-y-4 mb-8">
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 1</p>
          <p className="text-sm text-surface-500">Open the <a href="/protect-pdf" className="text-brand-600 hover:text-brand-700">Protect PDF tool</a> and drop in your document.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 2</p>
          <p className="text-sm text-surface-500">Type a password. Choose something the recipient can type but a guesser can’t: 12+ characters, or three unrelated words.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 3</p>
          <p className="text-sm text-surface-500">Click protect. The encryption runs locally in your browser — your file is read, encrypted, and returned as a new password-protected PDF.</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
          <p className="font-medium text-surface-800 mb-1">Step 4</p>
          <p className="text-sm text-surface-500">Send the file, and share the password through a <em>different channel</em> — if the PDF goes by email, the password goes by phone or chat. Same-channel delivery defeats the point.</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">What Password Protection Does (and Doesn’t) Do</h2>
      <p className="text-surface-500 leading-relaxed mb-4">Being honest about the security model:</p>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Does:</strong> stops anyone without the password from opening the document — the practical protection for files in transit and at rest</li>
        <li><strong>Does:</strong> works everywhere — the recipient opens it in Adobe Reader, Preview, or their phone with no extra software</li>
        <li><strong>Doesn’t:</strong> make the document uncrackable forever. RC4 128-bit (what the tool uses) deters casual snooping, not a determined cryptographer</li>
        <li><strong>Doesn’t:</strong> protect against a recipient who forwards the file and password together</li>
      </ul>
      <p className="text-surface-500 leading-relaxed mb-8">
        For most real-world situations — emailing a contract to one person, uploading a form to an HR portal — that protection level is exactly right. For anything adversarial, combine encryption with common sense about who you send things to.
      </p>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Other Free Ways (Compared)</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li><strong>Adobe Acrobat online:</strong> works, but requires sign-in, uploads your document to Adobe’s servers, and nudges you toward a subscription</li>
        <li><strong>macOS Preview:</strong> open the PDF → File → Edit → Encrypt. Free and offline, but Mac-only</li>
        <li><strong>Microsoft Word:</strong> export with password protection — but re-exporting a PDF through Word can shift the layout</li>
        <li><strong>PDFCraft (this page’s tool):</strong> free, no account, browser-local — the only option that combines “no install” with “no upload”</li>
      </ul>

      <h2 className="text-xl font-bold text-surface-900 mt-8 mb-4">Related Privacy Workflows</h2>
      <ul className="list-disc pl-6 space-y-1 text-surface-500 mb-8">
        <li>Combine several sensitive documents first, then encrypt once: <a href="/blog/merge-pdf-offline" className="text-brand-600 hover:text-brand-700">offline merging guide</a></li>
        <li>Shrink a heavy scan before emailing it: <a href="/blog/why-is-my-pdf-so-large" className="text-brand-600 hover:text-brand-700">why is my PDF so large</a></li>
        <li>Add a confidentiality footer at the same time: <a href="/watermark-pdf" className="text-brand-600 hover:text-brand-700">watermark tool</a></li>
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
        <p className="text-surface-700 mb-3">Protect a document now?</p>
        <a href="/protect-pdf" className="inline-block px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          Try Protect PDF Tool →
        </a>
      </div>
    </BlogLayout>
  );
}
