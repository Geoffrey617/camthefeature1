import { BrowserRouter, Routes, Route } from 'react-router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { BestSellersPage } from './pages/BestSellersPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/best-sellers" element={<BestSellersPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
