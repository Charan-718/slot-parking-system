import { Link } from 'lucide-react';

const UrlUpload = ({ onImageSelect, imageUrl, setImageUrl }) => {
  const handleUrlSubmit = () => {
    if (imageUrl) {
      onImageSelect(imageUrl);
    }
  };

  return (
    <div className="url-upload-container space-y-4">
      <div className="url-input-container relative">
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://example.com/parking-lot.jpg"
          className="url-input w-full px-6 py-4 rounded-2xl border-2 border-gray-300 focus:border-indigo-500 focus:outline-none transition-all duration-300 text-lg"
          onKeyPress={(e) => e.key === 'Enter' && handleUrlSubmit()}
        />
        <Link className="url-input-icon absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
      </div>
      <button
        onClick={handleUrlSubmit}
        className="load-image-btn w-full py-4 px-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
      >
        Load Image
      </button>
    </div>
  );
};

export default UrlUpload;