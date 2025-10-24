import { Upload, Link } from 'lucide-react';
import './UploadMethodSelector.css'

const UploadMethodSelector = ({ selectedMethod, onMethodChange }) => {
  return (
    <div className="upload-method-selector">
      <button
        onClick={() => onMethodChange('local')}
        className={`upload-method-btn ${selectedMethod === 'local' ? 'active' : 'inactive'}`}
      >
        <Upload className="upload-icon" />
        Upload from Device
      </button>
      <button
        onClick={() => onMethodChange('url')}
        className={`upload-method-btn ${selectedMethod === 'url' ? 'active' : 'inactive'}`}
      >
        <Link className="upload-icon" />
        Use Image URL
      </button>
    </div>
  );
};

export default UploadMethodSelector;