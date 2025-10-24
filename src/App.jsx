import React, { useState } from 'react';
import { Loader, AlertCircle } from 'lucide-react';
import Header from './components/Header/Header';
import UploadMethodSelector from './components/UploadMethodSelector/UploadMethodSelector';
import LocalUpload from './components/LocalUpload/LocalUpload';
import UrlUpload from './components/UrlUpload/UrlUpload';
import ResultsDisplay from './components/ResultsDisplay/ResultsDisplay';
import { useParkingAnalysis } from './hooks/useParkingAnalysis';
import { UPLOAD_METHODS } from './utils/constants';

const App = () => {
  const [uploadMethod, setUploadMethod] = useState(UPLOAD_METHODS.LOCAL);
  const [previewImage, setPreviewImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const { isAnalyzing, results, error, analyzeImage } = useParkingAnalysis();

  const handleAnalyze = async () => {
    if (previewImage) {
      await analyzeImage(previewImage);
    }
  };

  return (
    <div className="app-container">
      <Header />
      
      <main className="app-main">
        <div className="upload-section">
          <UploadMethodSelector
            selectedMethod={uploadMethod}
            onMethodChange={setUploadMethod}
          />

          {uploadMethod === UPLOAD_METHODS.LOCAL ? (
            <LocalUpload
              onImageSelect={setPreviewImage}
              previewImage={previewImage}
            />
          ) : (
            <UrlUpload
              onImageSelect={setPreviewImage}
              imageUrl={imageUrl}
              setImageUrl={setImageUrl}
            />
          )}

          {previewImage && !isAnalyzing && !results && (
            <button
              onClick={handleAnalyze}
              className="analyze-btn"
              disabled={isAnalyzing}
            >
              Analyze Parking Slots
            </button>
          )}

          {error && (
            <div className="error-container">
              <AlertCircle className="error-icon" />
              <p className="error-text">Error: {error}</p>
              <p className="error-subtext">Using demo data for display</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="loading-container">
              <Loader className="loading-spinner" />
              <p className="loading-text">Analyzing parking slots...</p>
              <p className="loading-subtext">Connecting to AI model...</p>
            </div>
          )}
        </div>

        <ResultsDisplay results={results} image={previewImage} />
      </main>
    </div>
  );
};

export default App;
