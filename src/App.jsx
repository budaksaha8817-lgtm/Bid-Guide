import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Category from './components/Category';
import Bidding from './components/Bidding';
import FAQ from './components/FAQ';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentCategory, setCurrentCategory] = useState(null);

  const renderContent = () => {
    if (currentCategory) {
      return <Category category={currentCategory} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'bidding':
        return <Bidding />;
      case 'faq':
        return <FAQ />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        currentPage={currentPage}
        currentCategory={currentCategory}
        setCurrentPage={setCurrentPage}
        setCurrentCategory={setCurrentCategory}
      />
      <div className="content">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
