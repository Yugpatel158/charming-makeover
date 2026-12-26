import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import { Loading } from "./components/ui.jsx";

// Inner pages are code-split so the home page loads fast.
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Bridal = lazy(() => import("./pages/Bridal.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Reviews = lazy(() => import("./pages/Reviews.jsx"));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Book = lazy(() => import("./pages/Book.jsx"));
const Privacy = lazy(() => import("./pages/Privacy.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageFallback() {
  return (
    <div className="page-loading">
      <Loading label="" />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {/* the Portfolio page was merged into the Gallery */}
        <Route path="portfolio" element={<Navigate to="/gallery" replace />} />
        {[
          ["about", About],
          ["services", Services],
          ["bridal", Bridal],
          ["gallery", Gallery],
          ["reviews", Reviews],
          ["faq", Faq],
          ["contact", Contact],
          ["book", Book],
          ["privacy", Privacy],
          ["admin", Admin],
          ["*", NotFound],
        ].map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<PageFallback />}>
                <Page />
              </Suspense>
            }
          />
        ))}
      </Route>
    </Routes>
  );
}
