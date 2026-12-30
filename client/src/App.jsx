import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Suspense, lazy } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingButtons from './components/common/FloatingButtons';
import ScrollToTop from './components/common/ScrollToTop';
import AnniversaryModal from './components/common/AnniversaryModal';
import IntroVideoModal from './components/common/IntroVideoModal';
import './styles/index.css';

// Public pages (eager loaded for LCP)
import HomePage from './pages/HomePage';
import { AREAS } from './data/areasData';
import { SUBURB_PAGES } from './data/suburbsData';

// Lazy-loaded pages
const ServicesPage            = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage       = lazy(() => import('./pages/ServiceDetailPage'));
const EndOfLeasePage          = lazy(() => import('./pages/EndOfLeasePage'));
const PostConstructionPage    = lazy(() => import('./pages/PostConstructionPage'));
const PreSalePage             = lazy(() => import('./pages/PreSalePage'));
const GalleryPage             = lazy(() => import('./pages/GalleryPage'));
const BlogPage                = lazy(() => import('./pages/BlogPage'));
const BlogDetailPage          = lazy(() => import('./pages/BlogDetailPage'));
const AboutPage               = lazy(() => import('./pages/AboutPage'));
const ContactPage             = lazy(() => import('./pages/ContactPage'));
const ChecklistPage           = lazy(() => import('./pages/ChecklistPage'));
const PricesPage              = lazy(() => import('./pages/PricesPage'));
const AreaPage                = lazy(() => import('./pages/AreaPage'));
const SuburbPage              = lazy(() => import('./pages/SuburbPage'));
const RequestQuotePage        = lazy(() => import('./pages/RequestQuotePage'));
const NotFoundPage            = lazy(() => import('./pages/NotFoundPage'));

// Loading fallback
const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-neutral-400 text-sm">Loading...</p>
    </div>
  </div>
);

// Layout wrapper for public pages
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <div className="w-full">{children}</div>
    <Footer />
    <FloatingButtons />
    <AnniversaryModal />
    <IntroVideoModal />
  </>
);

// Everything inside the router; shared by the browser and the build-time pre-render.
export const AppShell = () => (
  <HelmetProvider>
      <ScrollToTop />
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/"                                    element={<PublicLayout><HomePage /></PublicLayout>} />
          <Route path="/services"                            element={<PublicLayout><ServicesPage /></PublicLayout>} />
          <Route path="/services/end-of-lease-cleaning"      element={<PublicLayout><EndOfLeasePage /></PublicLayout>} />
          <Route path="/services/bond-cleaning"              element={<Navigate to="/services/end-of-lease-cleaning" replace />} />
          <Route path="/services/post-construction-cleaning" element={<PublicLayout><PostConstructionPage /></PublicLayout>} />
          <Route path="/services/pre-sale-cleaning"          element={<PublicLayout><PreSalePage /></PublicLayout>} />
          <Route path="/services/pre-construction-cleaning"  element={<Navigate to="/services/pre-sale-cleaning" replace />} />
          <Route path="/services/:slug"                      element={<PublicLayout><ServiceDetailPage /></PublicLayout>} />
          <Route path="/gallery"                             element={<PublicLayout><GalleryPage /></PublicLayout>} />
          <Route path="/blog"                                element={<PublicLayout><BlogPage /></PublicLayout>} />
          <Route path="/blog/:slug"                          element={<PublicLayout><BlogDetailPage /></PublicLayout>} />
          <Route path="/about"                               element={<PublicLayout><AboutPage /></PublicLayout>} />
          <Route path="/contact"                             element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/checklist"                           element={<PublicLayout><ChecklistPage /></PublicLayout>} />
          <Route path="/bond-cleaning-prices"                element={<PublicLayout><PricesPage /></PublicLayout>} />
          {AREAS.map((area) => (
            <Route key={area.path} path={area.path} element={<PublicLayout><AreaPage area={area} /></PublicLayout>} />
          ))}
          {SUBURB_PAGES.map((suburb) => (
            <Route key={suburb.path} path={suburb.path} element={<PublicLayout><SuburbPage suburb={suburb} /></PublicLayout>} />
          ))}
          <Route path="/request-quote"                       element={<PublicLayout><RequestQuotePage /></PublicLayout>} />
          <Route path="*"                                    element={<PublicLayout><NotFoundPage /></PublicLayout>} />
        </Routes>
      </Suspense>
  </HelmetProvider>
);

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <AppShell />
  </BrowserRouter>
);

export default App;
