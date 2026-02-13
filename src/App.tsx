import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Tournaments from './pages/Tournaments';
import Upload from './pages/Upload';
import Leaderboard from './pages/Leaderboard';
import Rules from './pages/Rules';
import Contact from './pages/Contact';
import Sponsor from './pages/Sponsor';
import { Page } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'tournaments':
        return <Tournaments />;
      case 'upload':
        return <Upload />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'rules':
        return <Rules />;
      case 'contact':
        return <Contact />;
      case 'sponsor':
        return <Sponsor />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
