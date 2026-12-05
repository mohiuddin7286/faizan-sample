import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Index from "./pages/Index";
import Saints from "./pages/Saints";
import Lineage from "./pages/Lineage";
import Series from "./pages/Series";
import Poetry from "./pages/Poetry";
import Places from "./pages/Places";
import UrsCalendar from "./pages/UrsCalendar";
import Glossary from "./pages/Glossary";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/saints" element={<Saints />} />
              <Route path="/lineage" element={<Lineage />} />
              <Route path="/series" element={<Series />} />
              <Route path="/poetry" element={<Poetry />} />
              <Route path="/places" element={<Places />} />
              <Route path="/urs" element={<UrsCalendar />} />
              <Route path="/glossary" element={<Glossary />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
