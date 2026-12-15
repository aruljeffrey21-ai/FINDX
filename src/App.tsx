import React from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { FindxProvider, useFindx } from './context/FindxContext';
import { AboutPage } from './pages/AboutPage';
import { AIMatchingPage } from './pages/AIMatchingPage';
import { BrowsePage } from './pages/BrowsePage';
import { ClaimsPage } from './pages/ClaimsPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomePage } from './pages/HomePage';
import { ItemDetailsPage } from './pages/ItemDetailsPage';
import { ReportFormPage } from './pages/ReportFormPage';

function PageView() {
  const { route } = useFindx();

  switch (route) {
    case 'home':
      return <HomePage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'report-lost':
      return <ReportFormPage key="lost" mode="lost" />;
    case 'report-found':
      return <ReportFormPage key="found" mode="found" />;
    case 'ai-matches':
      return <AIMatchingPage />;
    case 'browse':
      return <BrowsePage />;
    case 'item-details':
      return <ItemDetailsPage />;
    case 'claims':
      return <ClaimsPage />;
    case 'about':
      return <AboutPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <FindxProvider>
      <div className="flex min-h-screen flex-col bg-[#060B18] text-slate-100">
        <Navbar />
        <main className="flex-1">
          <PageView />
        </main>
        <Footer />
      </div>
    </FindxProvider>
  );
}
