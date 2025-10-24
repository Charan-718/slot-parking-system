import { Upload } from 'lucide-react';

const LocalUpload = ({ onImageSelect, previewImage }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onImageSelect(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="upload-container">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="file-input"
        id="file-upload"
      />
      <label htmlFor="file-upload" className="upload-area">
        {previewImage ? (
          <div className="preview-container">
            <img
              src={previewImage}
              alt="Preview"
              className="preview-image"
            />
            <div className="preview-overlay">
              <span className="change-text">Change Image</span>
            </div>
          </div>
        ) : (
          <div className="upload-area-content">
            <Upload className="upload-main-icon" />
            <p className="upload-title">Click to upload parking<br/> lot image</p>
            <p className="upload-subtitle">PNG, JPG up to 10MB</p>
          </div>
        )}
      </label>
    </div>
  );
};

export default LocalUpload;