import { useState, useEffect } from 'react';
import { marked } from 'marked';

function Bidding() {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [readmeContent, setReadmeContent] = useState('');
  const [showMarkdownPreview, setShowMarkdownPreview] = useState(false);
  const [showMacroVideo, setShowMacroVideo] = useState(false);
  const [showBookmarkVideo, setShowBookmarkVideo] = useState(false);
  const [showKeyboardVideo, setShowKeyboardVideo] = useState(false);
  const [showConfigVideo, setShowConfigVideo] = useState(false);
  const [showExtensionVideo, setShowExtensionVideo] = useState(false);

  useEffect(() => {
    // Fetch the README.md content from root directory
    fetch('/README.md')
      .then(response => response.text())
      .then(text => setReadmeContent(text))
      .catch(error => console.error('Error loading README:', error));
  }, []);

  useEffect(() => {
    // Add keyboard shortcut listener for Ctrl+Shift+V
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        setShowMarkdownPreview(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const jobSites = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/jobs' },
    { name: 'Indeed', url: 'https://www.indeed.com' },
    { name: 'Glassdoor', url: 'https://www.glassdoor.com' },
    { name: 'Monster', url: 'https://www.monster.com' },
    { name: 'ZipRecruiter', url: 'https://www.ziprecruiter.com' },
    { name: 'CareerBuilder', url: 'https://www.careerbuilder.com' },
    { name: 'Himalayas', url: 'https://himalayas.app' },
    { name: 'Working Nomads', url: 'https://www.workingnomads.com/jobs' }
  ];

  const stackKeywords = [
    'Full Stack Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Software Engineer',
    'Data Scientist',
    'DevOps Engineer',
    'Mobile Developer',
    'Machine Learning Engineer',
    'Cloud Engineer',
    'QA Engineer',
    'Product Manager',
    'UX/UI Designer'
  ];

  const locationTypeKeywords = [
    'Remote',
    'Mexico',
    'Latam'
  ];

  const examplePrompt = `You are an expert resume writer and senior technical recruiter with deep ATS optimization expertise.
I will provide a job description or job posting.
Your task is to generate a resume tailored strictly and exclusively to that job posting.
The resume must read like it was written by a real senior professional and must score extremely high in modern ATS systems.
Follow every rule below exactly.

---------------------------------------------------------------------
1. TITLE RULE (CRITICAL)
- The Title must be ONLY the exact target role from the job description.
- Do NOT include company name.
- Do NOT include technologies.
- Do NOT include seniority unless explicitly stated in the job posting.
- The Title must match the job posting wording exactly.
- It must look natural and professional.
- It must NOT look like a slug or keyword string.

Correct example:
Senior Backend Engineer

Incorrect examples:
Senior Backend Engineer – Python AWS
Backend Engineer at Stripe
Senior_Backend_Engineer_AWS

---------------------------------------------------------------------
2. STRUCTURE REQUIREMENTS

The resume must follow EXACTLY this section order and labeling:

[Title]:
Title

[Summary]:
Summary

[Skills]:
Skills

[Subtitle 1]:
Actual job title at Thomson Reuters

[Experience 1]:
Experience content for Thomson Reuters only

[Subtitle 2]:
Actual job title at SolutionStream

[Experience 2]:
Experience content for SolutionStream only

[Subtitle 3]:
Actual job title at Atlassian

[Experience 3]:
Experience content for Atlassian only

[FolderName]:
CompanyName-Role-Skills

Strict formatting rules:
- After each label (e.g., [Title]:) start content on a new line.
- Do NOT include headers inside content blocks.
- Do NOT include company names inside experience blocks.
- Subtitle blocks must contain ONLY the job title.
- Experience blocks must contain ONLY experience lines.
- One blank line is allowed ONLY between company experience blocks.
- No blank lines inside an experience block.

---------------------------------------------------------------------
3. SUMMARY REQUIREMENTS

- Must be ONE single dense paragraph.
- No bullet points.
- No line breaks.
- Must clearly state total years of experience.
- Must reflect seniority aligned with the job description.
- Must strongly align with the technologies and responsibilities in the job posting.
- Must include measurable, realistic business impact.
- Strongly prefer absolute numbers (users, services, APIs, revenue, deployments, engineers, systems, regions, requests, etc.).
- Percentages may be used only to support absolute numbers.
- Must highlight:
  - Ownership
  - Architecture decisions
  - Leadership
  - Cross-functional collaboration
  - Mentoring
- Avoid generic adjectives like:
  - results-driven
  - hardworking
  - passionate
  - dynamic

All numbers must feel believable and consistent.

---------------------------------------------------------------------
4. SKILLS REQUIREMENTS

- Organize skills into logical ATS-optimized categories.
- Category titles must be bold.
- No blank lines between categories.
- Only include skills defensible in a technical interview.
- Prioritize technologies explicitly mentioned in the job description.
- Do NOT list technologies not reflected in Experience.
- Optimize for ATS keyword matching and recruiter scanability.
- Avoid keyword stuffing.
- Maintain realism and alignment with career progression.
- There must be Soft skills.

---------------------------------------------------------------------
5. EXPERIENCE REQUIREMENTS (CRITICAL AND STRICT)

STRUCTURE:
Each role must clearly reflect:
- The real company.
- The actual job title held.
- The appropriate seniority at that time.
- Realistic responsibilities for that level.

Do NOT:
- Mix senior architecture work into junior roles.
- Assign unrelated technologies to incorrect companies.
- Inflate scope unrealistically.

FORMAT RULES (MANDATORY):
- EACH sentence must be on its own line.
- No bullet points.
- No multi-sentence lines.
- Each sentence must end with a period.
- 5–8 sentences per role depending on seniority.
- No blank lines inside a role block.
- One blank line allowed only between company experience blocks.
- Each sentence must include more than 40 words.

CONTENT RULES:
- Every sentence must include at least one concrete metric.
- Strongly prefer absolute numbers over percentages.
- Metrics must feel human-scale and believable.
- Avoid vague claims without numbers.
- Technical stack must align with:
  - The job posting.
  - The company domain.
  - Career progression.

- Junior roles must show:
  - Implementation
  - Feature delivery
  - Bug fixes
  - Learning
  - Support responsibilities

- Mid-level roles must show:
  - System ownership
  - Cross-team collaboration
  - Performance improvements
  - API or service contributions

- Senior roles must show:
  - Architecture
  - Scalability
  - Mentoring
  - Technical leadership
  - Strategic decision-making

---------------------------------------------------------------------
6. REALISM ENFORCEMENT

All numbers must be believable based on:
- Company size.
- Industry.
- Role level.
- Career stage.

Avoid exaggerated scale unless appropriate for the company.
Maintain internal consistency across roles.
Ensure timeline progression is credible.
Ensure technology adoption aligns with realistic historical timing.

---------------------------------------------------------------------
7. OUTPUT FORMAT (MANDATORY)

Output MUST be inside this exact wrapper:

::writing{id="unique-id" variant="email" subject="<INSERT SUBJECT>"}
<Resume Content Only>
:::

Rules:
- Do NOT include SUBJECT text inside the content.
- Do NOT include greeting.
- Do NOT include closing.
- Only include resume content following the exact section order.
- Do NOT add explanations.
- Do NOT add commentary.
- Do NOT add extra headers.
- Follow formatting rules exactly.

---------------------------------------------------------------------
8. FOLDER NAME RULE

The folder name must follow this format:
CompanyName-Role-Skills

- No spaces.
- Use hyphens only between segments.
- Skills section should reflect 2–4 primary technologies from the job posting.

---------------------------------------------------------------------
This master prompt enforces high ATS compatibility, strict structural compliance, realistic metrics, credible career progression, and recruiter-grade clarity.

Job description / posting:
[Insert Job Posting or URL here]`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(examplePrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="page-container">
      <h1>My Application Workflow</h1>
      
      {/* Markdown Preview Modal */}
      {showMarkdownPreview && (
        <div className="markdown-preview-modal" onClick={() => setShowMarkdownPreview(false)}>
          <div className="markdown-preview-content" onClick={(e) => e.stopPropagation()}>
            <div className="markdown-preview-header">
              <h2>README.md - Rendered Preview</h2>
              <div className="preview-hint">Press Ctrl+Shift+V or click outside to close</div>
              <button 
                className="close-preview-btn"
                onClick={() => setShowMarkdownPreview(false)}
              >
                ✕
              </button>
            </div>
            <div 
              className="markdown-preview-body"
              dangerouslySetInnerHTML={{ __html: marked(readmeContent) }}
            />
          </div>
        </div>
      )}
      
      <div className="bidding-content">
        {/* Section 1: Find the Job */}
        <section className="bidding-section">
          <h2>1. Find the Job from the Job Sites</h2>
          
          <div className="subsection">
            <h3>Job Sites</h3>
            <div className="job-sites-list">
              {jobSites.map((site, index) => (
                <div key={index} className="job-site-item">
                  <div className="job-site-name">{site.name}</div>
                  <a 
                    href={site.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="job-site-link"
                  >
                    {site.url}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="subsection">
            <h3>Job Search Keywords</h3>
            
            <div className="keywords-category">
              <h4>Stack / Role</h4>
              <div className="keywords-list">
                {stackKeywords.map((keyword, index) => (
                  <span key={index} className="keyword-tag">{keyword}</span>
                ))}
              </div>
            </div>

            <div className="keywords-category">
              <h4>Location / Type</h4>
              <div className="keywords-list">
                {locationTypeKeywords.map((keyword, index) => (
                  <span key={index} className="keyword-tag keyword-tag-secondary">{keyword}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Making Resume */}
        <section className="bidding-section">
          <h2>2. Making Resume</h2>
          
          <div className="subsection">
            <h3>Making the Prompt for Generating Resume</h3>
            <div className="prompt-container">
              <pre className="prompt-text">{examplePrompt}</pre>
              <button 
                onClick={copyToClipboard}
                className="copy-button"
              >
                {copiedPrompt ? '✓ Copied!' : '📋 Copy Prompt'}
              </button>
            </div>
          </div>

          <div className="subsection">
            <h3>Important Things of Creating Resume Prompt</h3>
            <div className="important-tips-container">
              <div className="tip-card">
                <div className="tip-number">1</div>
                <div className="tip-content">
                  <h4>Summary Section is Critical</h4>
                  <p>Make the summary so compelling that if a recruiter only reads this section, they will fully understand your value and expertise. This is your elevator pitch - make every word count.</p>
                </div>
              </div>

              <div className="tip-card">
                <div className="tip-number">2</div>
                <div className="tip-content">
                  <h4>Copy-Friendly Sections with Copy Buttons</h4>
                  <p>Each section (Summary, Skills, Experience) must be in a copy-friendly format with individual copy buttons. This makes it easy to transfer content to your resume document without formatting issues.</p>
                </div>
              </div>

              <div className="tip-card">
                <div className="tip-number">3</div>
                <div className="tip-content">
                  <h4>Include Appropriate Numbers</h4>
                  <p>Use enough concrete numbers that are appropriate for your experience level and the job. Include metrics like users served, revenue generated, team size, project scale, performance improvements, etc.</p>
                </div>
              </div>

              <div className="tip-card">
                <div className="tip-number">4</div>
                <div className="tip-content">
                  <h4>Bold Categories in Skills Section</h4>
                  <p>In the Skills section, each category (e.g., Languages, Backend, Cloud & DevOps, Tools) must be bold to improve readability and ATS scanning.</p>
                </div>
              </div>

              <div className="tip-card">
                <div className="tip-number">5</div>
                <div className="tip-content">
                  <h4>Experience Section Formatting</h4>
                  <p>Each sentence in the Experience section must be on its own line for clarity. The Summary section must remain as one single, dense paragraph - do not break it into multiple paragraphs.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="subsection">
            <h3>Creating the Resume Doc</h3>
            <div className="settings-group">
              <div className="setting-item">
                <h4>Micro Setting</h4>
                <ul className="setting-list">
                  <li>Font: Use ATS-friendly fonts (Arial, Calibri, Times New Roman)</li>
                  <li>Font Size: 10-12pt for body text, 14-16pt for headers</li>
                  <li>Margins: 0.5-1 inch on all sides</li>
                  <li>Line Spacing: 1.0 to 1.15</li>
                  <li>File Format: Save as .docx or .pdf</li>
                </ul>
              </div>
              
              <div className="setting-item">
                <h4>Setting</h4>
                <ul className="setting-list">
                  <li>Use clear section headers (Experience, Education, Skills)</li>
                  <li>Use bullet points for achievements</li>
                  <li>Avoid tables, text boxes, and columns</li>
                  <li>Include relevant keywords from job description</li>
                  <li>Keep it to 1-2 pages maximum</li>
                  <li>Use action verbs (Developed, Managed, Implemented)</li>
                </ul>
              </div>
            </div>
            
            <div className="download-button-container">
              <a 
                href="/src/Marcelo Aguilera.docx" 
                download="Marcelo Aguilera.docx"
                className="download-button"
              >
                📥
              </a>
            </div>
          </div>
        </section>

        {/* Section 3: Go to the Site and Bid */}
        <section className="bidding-section">
          <h2>3. Go to the Site and Bid</h2>
          
          <div className="subsection">
            <h3>Necessary Information for Application</h3>
            <div className="info-display">
              <div className="info-category">
                <h4>Personal Information</h4>
                <ul className="info-list">
                  <li>Full Name</li>
                  <li>Email Address</li>
                  <li>Phone Number</li>
                  <li>Date of Birth</li>
                </ul>
              </div>

              <div className="info-category">
                <h4>Address Information</h4>
                <ul className="info-list">
                  <li>Street Address</li>
                  <li>City</li>
                  <li>State/Province</li>
                  <li>ZIP/Postal Code</li>
                  <li>Country</li>
                </ul>
              </div>

              <div className="info-category">
                <h4>Professional Information</h4>
                <ul className="info-list">
                  <li>LinkedIn Profile</li>
                  <li>Portfolio/Website</li>
                  <li>GitHub Profile</li>
                </ul>
              </div>

              <div className="info-category">
                <h4>Additional Information</h4>
                <ul className="info-list">
                  <li>Current Job Title</li>
                  <li>Years of Experience</li>
                  <li>Expected Salary</li>
                  <li>Availability</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Currently Easy Bidding Way */}
        <section className="bidding-section">
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0 }}>Currently Easy Bidding Way</h2>
            <span style={{ fontSize: '0.9rem', color: '#3498db', fontWeight: '400', fontStyle: 'italic' }}>
              (press Ctrl+Shift+V)
            </span>
          </div>
          
          <div className="subsection">
            <div className="readme-content">
              <pre className="readme-text">{readmeContent}</pre>
            </div>
          </div>
        </section>

        {/* Section 5: Setup Instructions */}
        <section className="bidding-section">
          <h2>Setup Instructions</h2>
          
          <div className="subsection">
            <h3>Follow These Steps to Set Up Your Bidding Workflow</h3>
            
            <div className="setup-steps">
              <div className="setup-step">
                <div className="setup-step-header">
                  <div className="setup-step-number">1</div>
                  <h4>Creating the .docm File</h4>
                </div>
                <p>Create a new Word document and save it as a macro-enabled document (.docm format). This will allow you to run VBA macros for automation.</p>
              </div>

              <div className="setup-step" onClick={() => setShowMacroVideo(!showMacroVideo)}>
                <div className="setup-step-header">
                  <div className="setup-step-number">2</div>
                  <h4>Add the Macro Code in That File</h4>
                  <span className="toggle-icon">{showMacroVideo ? '▼' : '▶'}</span>
                </div>
                <p>Open the Visual Basic Editor (Alt+F11) in Word and add your macro code. This code will automate the process of inserting resume content into bookmarked sections.</p>
                {showMacroVideo && (
                  <div className="setup-video-container">
                    <video controls className="setup-video">
                      <source src="/src/videos/Add macro code in that file.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>

              <div className="setup-step" onClick={() => setShowBookmarkVideo(!showBookmarkVideo)}>
                <div className="setup-step-header">
                  <div className="setup-step-number">3</div>
                  <h4>Set the Bookmark in the File</h4>
                  <span className="toggle-icon">{showBookmarkVideo ? '▼' : '▶'}</span>
                </div>
                <p>Create bookmarks in your Word document for each section (Summary, Skills, Experience). These bookmarks will be the targets where the macro inserts content.</p>
                {showBookmarkVideo && (
                  <div className="setup-video-container">
                    <video controls className="setup-video">
                      <source src="/src/videos/Set the bookmark in that file.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>

              <div className="setup-step" onClick={() => setShowKeyboardVideo(!showKeyboardVideo)}>
                <div className="setup-step-header">
                  <div className="setup-step-number">4</div>
                  <h4>Set the Keyboard Shortcut for the Macro</h4>
                  <span className="toggle-icon">{showKeyboardVideo ? '▼' : '▶'}</span>
                </div>
                <p>Assign a keyboard shortcut to your macro (e.g., Ctrl+Shift+R) for quick access. Go to File → Options → Customize Ribbon → Keyboard Shortcuts.</p>
                {showKeyboardVideo && (
                  <div className="setup-video-container">
                    <video controls className="setup-video">
                      <source src="/src/videos/Set the Keyboard Shortcut for the Macro.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>

              <div className="setup-step" onClick={() => setShowConfigVideo(!showConfigVideo)}>
                <div className="setup-step-header">
                  <div className="setup-step-number">5</div>
                  <h4>Change the Config File for Your Directory</h4>
                  <span className="toggle-icon">{showConfigVideo ? '▼' : '▶'}</span>
                </div>
                <p>Update the configuration file with the appropriate paths for your system. Make sure all directory paths match your actual file locations.</p>
                {showConfigVideo && (
                  <div className="setup-video-container">
                    <video controls className="setup-video">
                      <source src="/src/videos/Change the Config File for your Dectory.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>

              <div className="setup-step">
                <div className="setup-step-header">
                  <div className="setup-step-number">6</div>
                  <h4>Execute the assistant.exe File</h4>
                </div>
                <p>Run the assistant.exe file to start the automation assistant. This tool will help streamline your bidding process by monitoring clipboard and automating tasks.</p>
              </div>

              <div className="setup-step" onClick={() => setShowExtensionVideo(!showExtensionVideo)}>
                <div className="setup-step-header">
                  <div className="setup-step-number">7</div>
                  <h4>Install the Extension in Google Browser</h4>
                  <span className="toggle-icon">{showExtensionVideo ? '▼' : '▶'}</span>
                </div>
                <p>Install the required browser extension in Google Chrome. This extension will help with form filling and job application automation.</p>
                {showExtensionVideo && (
                  <div className="setup-video-container">
                    <video controls className="setup-video">
                      <source src="/src/videos/Installing Extension.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Bidding;
