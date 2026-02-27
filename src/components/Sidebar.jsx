import { useState } from 'react';

function Sidebar({ currentPage, currentCategory, setCurrentPage, setCurrentCategory }) {
  const [beforeBiddingExpanded, setBeforeBiddingExpanded] = useState(false);

  const handlePageClick = (page) => {
    setCurrentPage(page);
    setCurrentCategory(null);
  };

  const handleCategoryClick = (category) => {
    setCurrentCategory(category);
    setCurrentPage(null);
  };

  const toggleBeforeBidding = () => {
    setBeforeBiddingExpanded(!beforeBiddingExpanded);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Job Hunt Helper</h2>
      </div>
      <nav className="sidebar-nav">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); handlePageClick('home'); }}
          className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
        >
          <span className="nav-icon">🏠</span>
          Home
        </a>
        
        <div className="nav-section">
          <div className="nav-section-header" onClick={toggleBeforeBidding}>
            <span className="nav-text">
              <span className="nav-icon">📖</span>
              Learn First
            </span>
            <span className={`arrow ${beforeBiddingExpanded ? 'expanded' : ''}`}>▶</span>
          </div>
          <div className="nav-subsection" style={{ display: beforeBiddingExpanded ? 'block' : 'none' }}>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleCategoryClick('ats'); }}
              className={`nav-link ${currentCategory === 'ats' ? 'active' : ''}`}
            >
              <span className="nav-icon">⚙️</span>
              ATS Systems
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleCategoryClick('resume'); }}
              className={`nav-link ${currentCategory === 'resume' ? 'active' : ''}`}
            >
              <span className="nav-icon">📄</span>
              Resume Tips
            </a>
          </div>
        </div>

        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); handlePageClick('bidding'); }}
          className={`nav-link ${currentPage === 'bidding' ? 'active' : ''}`}
        >
          <span className="nav-icon">✨</span>
          Apply Now
        </a>
        
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); handlePageClick('faq'); }}
          className={`nav-link ${currentPage === 'faq' ? 'active' : ''}`}
        >
          <span className="nav-icon">❓</span>
          FAQ
        </a>
      </nav>
    </div>
  );
}

export default Sidebar;
