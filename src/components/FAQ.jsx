import { useState } from 'react';

const faqs = [
  {
    question: 'Do I really need to worry about ATS?',
    answer: 'Yeah, unfortunately. Most companies (especially big ones) use these systems to filter applications before a human even sees them. I learned this the hard way after sending out tons of applications with zero responses.'
  },
  {
    question: 'What exactly is an ATS anyway?',
    answer: 'It\'s basically a robot that reads your resume before any human does. It scans for keywords, checks formatting, and decides if you\'re worth a recruiter\'s time. Kind of brutal, but that\'s the reality.'
  },
  {
    question: 'How should I actually format my resume?',
    answer: 'Keep it simple - no fancy graphics, tables, or columns. Use standard fonts like Arial or Calibri. Stick to clear section headers. The ATS needs to be able to read it easily, so save the creative designs for your portfolio.'
  },
  {
    question: 'Can I use the same resume for every job?',
    answer: 'Nope, bad idea. I used to do this and got nowhere. You need to tailor your resume for each position - match their keywords, highlight relevant experience, basically show them you actually read the job description.'
  },
  {
    question: 'What are knockout questions and why do they matter?',
    answer: 'These are the questions during application that can instantly reject you. Like "Do you have 5 years of experience with X?" If you answer wrong, you\'re out. Read them carefully and be honest but strategic.'
  },
  {
    question: 'How long should my resume be?',
    answer: 'One page if you have less than 10 years of experience, two pages max otherwise. Recruiters spend like 6 seconds scanning it, so make every word count.'
  },
  {
    question: 'Should I include a cover letter?',
    answer: 'If they ask for one, definitely yes. If it\'s optional, I usually do it anyway for jobs I really want. It\'s a chance to show personality and explain why you\'re a good fit beyond just your resume.'
  },
  {
    question: 'What is the best time for Mexico Bidding?',
    answer: 'The best time to submit job bids in Mexico is midweek, preferably Tuesday to Thursday, when recruiters are most active. Aim for morning (8:30–11:30 AM) or early afternoon (1:30–3:30 PM, Mexico City time) to increase the chance your bid is seen quickly. Submitting soon after a posting goes live and following up politely within 48–72 hours further boosts visibility and response likelihood.'
  },
  {
    question: 'How can we bid when not using a common browser?',
    answer: 'If you\'re having issues bidding with your regular browser, you can use SmartProxy. SmartProxy allows you to route your connection through different locations and provides better compatibility for bidding platforms. It\'s especially useful if you\'re facing regional restrictions or browser compatibility issues.'
  },
  {
    question: 'How to upload the state of the bid in the sheet?',
    answer: 'When creating your resume prompt, include the instruction: "Extract the company name and role in this format: \'company name - role\'". Then, when you input the job description into GPT, it will provide the extracted information in the response. Simply copy the company name and role from GPT\'s answer and paste it into your tracking sheet. This keeps your bid tracking organized and consistent.'
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-container">
      <h1>Questions I Had (You Probably Do Too)</h1>
      
      <div className="faq-search-container">
        <span className="faq-search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="faq-search-input"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="faq-clear-button"
          >
            ✕
          </button>
        )}
      </div>
      
      <div className="faq-list">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                <h3>{faq.question}</h3>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className={`faq-answer ${openIndex === index ? 'show' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No questions found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FAQ;
