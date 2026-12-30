import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { MergePDFPage } from './pages/MergePDFPage';
import { CompressPDFPage } from './pages/CompressPDFPage';
import { JpgToPDFPage } from './pages/JpgToPDFPage';
import { PdfToJpgPage } from './pages/PdfToJpgPage';
import { SplitPDFPage } from './pages/SplitPDFPage';
import { DeletePagesPage } from './pages/DeletePagesPage';
import { ProtectPDFPage } from './pages/ProtectPDFPage';
import { RotatePDFPage } from './pages/RotatePDFPage';
import { WatermarkPDFPage } from './pages/WatermarkPDFPage';
import { PageNumbersPDFPage } from './pages/PageNumbersPDFPage';
import { CropPDFPage } from './pages/CropPDFPage';
import { ExtractImagesPage } from './pages/ExtractImagesPage';
import { PdfOcrPage } from './pages/PdfOcrPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { BlogHomePage } from './pages/blog/BlogHomePage';
import { MergePDFBlogPage } from './pages/blog/MergePDFBlogPage';
import { CompressPDFBlogPage } from './pages/blog/CompressPDFBlogPage';
import { JpgToPDFBlogPage } from './pages/blog/JpgToPDFBlogPage';
import { PdfToJpgBlogPage } from './pages/blog/PdfToJpgBlogPage';
import { FeedbackButton } from './components/features/FeedbackButton';
import { SplitPDFBlogPage } from './pages/blog/SplitPDFBlogPage';
import { MergeOfflineBlogPage } from './pages/blog/MergeOfflineBlogPage';
import { PasswordProtectBlogPage } from './pages/blog/PasswordProtectBlogPage';
import { ExtractImagesBlogPage } from './pages/blog/ExtractImagesBlogPage';
import { PageNumbersBlogPage } from './pages/blog/PageNumbersBlogPage';
import { WhyPdfLargeBlogPage } from './pages/blog/WhyPdfLargeBlogPage';
import { WatermarkPdfBlogPage } from './pages/blog/WatermarkPdfBlogPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-surface-50 to-white flex flex-col">
        <Header />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/merge-pdf" element={<MergePDFPage />} />
            <Route path="/compress-pdf" element={<CompressPDFPage />} />
            <Route path="/jpg-to-pdf" element={<JpgToPDFPage />} />
            <Route path="/pdf-to-jpg" element={<PdfToJpgPage />} />
            <Route path="/split-pdf" element={<SplitPDFPage />} />
            <Route path="/delete-pages" element={<DeletePagesPage />} />
            <Route path="/protect-pdf" element={<ProtectPDFPage />} />
            <Route path="/rotate-pdf" element={<RotatePDFPage />} />
            <Route path="/watermark-pdf" element={<WatermarkPDFPage />} />
            <Route path="/page-numbers-pdf" element={<PageNumbersPDFPage />} />
            <Route path="/crop-pdf" element={<CropPDFPage />} />
            <Route path="/extract-images" element={<ExtractImagesPage />} />
            <Route path="/pdf-ocr" element={<PdfOcrPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/blog" element={<BlogHomePage />} />
            <Route path="/blog/merge-pdf" element={<MergePDFBlogPage />} />
            <Route path="/blog/compress-pdf" element={<CompressPDFBlogPage />} />
            <Route path="/blog/jpg-to-pdf" element={<JpgToPDFBlogPage />} />
            <Route path="/blog/pdf-to-jpg" element={<PdfToJpgBlogPage />} />
            <Route path="/blog/split-pdf" element={<SplitPDFBlogPage />} />
            <Route path="/blog/merge-pdf-offline" element={<MergeOfflineBlogPage />} />
            <Route path="/blog/password-protect-pdf" element={<PasswordProtectBlogPage />} />
            <Route path="/blog/extract-images-from-pdf" element={<ExtractImagesBlogPage />} />
            <Route path="/blog/add-page-numbers-to-pdf" element={<PageNumbersBlogPage />} />
            <Route path="/blog/why-is-my-pdf-so-large" element={<WhyPdfLargeBlogPage />} />
            <Route path="/blog/add-watermark-to-pdf" element={<WatermarkPdfBlogPage />} />
          </Routes>
        </main>
        <Footer />
        <FeedbackButton />
      </div>
    </BrowserRouter>
  );
}

export default App;
