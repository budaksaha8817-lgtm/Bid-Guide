import { useState } from 'react';
import { atsFiles, resumeFiles, fileExplanations } from '../data/files';

function Category({ category }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const files = category === 'ats' ? atsFiles : resumeFiles;
  const categoryName = category.toUpperCase();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setIsPlaying(false);
  };

  const handlePlay = (file) => {
    setSelectedFile(file);
    setIsPlaying(true);
  };

  const handleBackToDetails = () => {
    setIsPlaying(false);
  };

  return (
    <div className="page-container">
      <h1>Before Bidding - {categoryName}</h1>
      
      <div className="content-layout">
        <div className="file-list">
          <h2>Available Files</h2>
          <ul>
            {files.map((file) => (
              <li 
                key={file}
                className={selectedFile === file ? 'selected' : ''}
                onClick={() => handleFileSelect(file)}
              >
                {file}
              </li>
            ))}
          </ul>
        </div>

        <div className="file-viewer">
          {selectedFile ? (
            isPlaying ? (
              <>
                <h2>{selectedFile}</h2>
                <div className="video-container">
                  <video controls width="100%" height="600px" style={{ border: '1px solid #ddd', borderRadius: '4px', background: '#000' }}>
                    <source src={`files/${category}/${selectedFile}.mp4`} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                  <button className="play-button-single" onClick={handleBackToDetails}>
                    ◀ Back to Details
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>{selectedFile}</h2>
                <div className="file-buttons">
                  <button className="play-button-single" onClick={() => handlePlay(selectedFile)}>
                    ▶ Play {selectedFile}
                  </button>
                </div>
                <div className="file-explanation">
                  <h3>About this file:</h3>
                  <p>{fileExplanations[selectedFile] || 'No description available.'}</p>
                </div>
              </>
            )
          ) : (
            <div className="file-placeholder">
              <p>📄 Select a file from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Category;
