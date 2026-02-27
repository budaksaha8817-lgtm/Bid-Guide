function Home() {
  return (
    <div className="page-container">
      <h1>
        <span className="page-icon">🏠</span>
        Hey there!
      </h1>
      <p className="subtitle">Welcome to my job application toolkit</p>
      
      <div className="intro-section">
        <h2>About This Project</h2>
        <p>
          I built this tool to help myself (and hopefully you too!) navigate the crazy world of job applications. 
          After applying to dozens of positions and learning the hard way about ATS systems, I decided to organize 
          everything I've learned into one place. No fluff, just practical stuff that actually works.
        </p>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>📖 Before You Apply</h3>
          <p>Everything about ATS systems and resume prep. Trust me, this stuff matters more than you think.</p>
        </div>
        
        <div className="feature-card">
          <h3>✨ Application Process</h3>
          <p>My step-by-step workflow for finding jobs, creating tailored resumes, and actually submitting applications.</p>
        </div>
        
        <div className="feature-card">
          <h3>❓ Questions?</h3>
          <p>Common questions I had (and you probably have too) about the whole process.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
