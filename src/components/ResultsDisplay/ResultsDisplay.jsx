import { Camera, CheckCircle, XCircle, Car, AlertCircle } from 'lucide-react';
import './ResultsDisplay.css'

const ResultsDisplay = ({ results, image }) => {
  if (!results) return null;

  return (
    <div className="results-container">
      <div className="results-card">
        
        {/* Analysis Summary */}
        {results.analysisSummary && (
          <div className="analysis-summary">
            <AlertCircle className="summary-icon" />
            <span className="summary-text">{results.analysisSummary}</span>
          </div>
        )}
        
        <div className="results-grid">
          <div className="result-card">
            <div className="result-card-header">
              <p className="result-card-value text-indigo-600">{results.total}</p>
              <div className="result-card-icon bg-indigo-100">
                <Camera className="result-icon text-indigo-600" />
              </div>
            </div>
            <h3 className="result-card-title">Total Slots</h3>
          </div>

          <div className="result-card">
            <div className="result-card-header">
              <p className="result-card-value text-red-600">{results.occupied}</p>
              <div className="result-card-icon bg-red-100">
                <XCircle className="result-icon text-red-600" />
              </div>
            </div>
              <h3 className="result-card-title">Occupied</h3>
          </div>

          <div className="result-card">
            <div className="result-card-header">
              <p className="result-card-value text-green-600">{results.empty}</p>
              <div className="result-card-icon bg-green-100">
                <CheckCircle className="result-icon text-green-600" />
              </div>
            </div>
              <h3 className="result-card-title">Available</h3>
          </div>

          {/* Cars Detected Card */}
          <div className="result-card">
            <div className="result-card-header">
              <p className="result-card-value text-blue-600">{results.carsDetected || 0}</p>
              <div className="result-card-icon bg-blue-100">
                <Car className="result-icon text-blue-600" />
              </div>
            </div>
            <h3 className="result-card-title">Cars Detected</h3>
          </div>
        </div>

        {/* Show processed image if available */}
        {results.processedImage ? (
          <div className="results-image-container">
            <img
              src={`data:image/jpeg;base64,${results.processedImage}`}
              alt="Processed parking lot analysis"
              className="results-image"
            />
            <p className="image-caption">AI Processed Image with Slot Detection</p>
          </div>
        ) : image && (
          <div className="results-image-container">
            <img
              src={image}
              alt="Original parking lot"
              className="results-image"
            />
            <p className="image-caption">Original Uploaded Image</p>
          </div>
        )}

        {/* Occupancy Rate */}
        <div className="occupancy-rate">
          <div className="occupancy-header">
            <span className="occupancy-title">Occupancy Rate</span>
            <span className="occupancy-value">{results.occupancyRate}%</span>
          </div>
          <div className="occupancy-bar">
            <div
              className="occupancy-fill"
              style={{ width: `${results.occupancyRate}%` }}
            ></div>
          </div>
        </div>

        {/* Slot Details */}
        {results.slotDetails && results.slotDetails.length > 0 && (
          <div className="slot-details">
            <h3 className="slot-details-title">Parking Slot Details</h3>
            <div className="slots-grid">
              {results.slotDetails.map(slot => (
                <div key={slot.slot_id} className={`slot-item ${slot.status}`}>
                  <span className="slot-number">Slot {slot.slot_id}</span>
                  <span className={`slot-status ${slot.status}`}>
                    {slot.status === 'occupied' ? '🔴 Occupied' : '🟢 Available'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;