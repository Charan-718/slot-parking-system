import { Camera } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="parking-header">
      {/* Background (optional) */}
      <div className="parking-header-bg"></div>

      {/* 👇 Rotating logo — positioned in front */}
      <div className="header-animated-logo">
        <img 
          src="/car-top-view.png" 
          alt="Smart Parking Logo-1" 
          className="rotating-logo"
        />
        <img 
          src="/car-top-view-2.png" 
          alt="Smart Parking Logo-2" 
          className="final-entry-logo"
        />
      </div>

      {/* Main content */}
      <div className="parking-header-content">
        <div className="parking-header-title">
          {/* <div className="parking-header-icon">
            <Camera className="parking-camera-icon" />
          </div> */}
          <div className="ruled-text-wrapper">
            <h1 className="parking-header-text">Slot Parking System</h1>
          </div>
        </div>
        <p className="parking-header-subtitle">AI-Powered Parking Slot Detection</p>
      </div>
    </header>
  );
};

export default Header;