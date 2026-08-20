import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from '@/context/BookingContext';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { FloatingButtons } from '@/components/FloatingButtons/FloatingButtons';
import { MobileContactBar } from '@/components/FloatingButtons/MobileContactBar';
import { QuickBookingPopup } from '@/components/QuickBooking/QuickBookingPopup';
import { ScrollToTop } from '@/components/ScrollToTop';

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const Amc = lazy(() => import('@/pages/Amc'));
const Contact = lazy(() => import('@/pages/Contact'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white pt-20">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin" />
        <p className="text-sm text-ink-500">Loading...</p>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white pt-20 px-4">
      <div className="text-center">
        <p className="text-7xl font-extrabold text-primary-600">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink-900">Page Not Found</h1>
        <p className="mt-2 text-ink-500">The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary mt-6">Back to Home</a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <ScrollToTop />
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/amc" element={<Amc />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingButtons />
        <MobileContactBar />
        <QuickBookingPopup />
      </BookingProvider>
    </BrowserRouter>
  );
}
