import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { DataProvider } from "./context/DataContext";
import Navbar from "./components/Navbar";
import Footer from "./sections/Footer";
import Home   from "./pages/Home";
import Menu   from "./pages/Menu";

// Lazy-load the Studio so it doesn't bloat the main bundle
const Studio = lazy(() => import("./pages/Studio"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"     element={<Home />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <Suspense fallback={<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',fontFamily:'sans-serif',color:'#666'}}>Loading Studio…</div>}>
          <Routes>
            {/* Studio runs full-screen, no Navbar/Footer, loaded on demand */}
            <Route path="/studio/*" element={<Studio />} />
            {/* Everything else gets the normal layout */}
            <Route path="/*" element={<AppLayout />} />
          </Routes>
        </Suspense>
      </DataProvider>
    </BrowserRouter>
  );
}
