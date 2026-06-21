import { useState } from 'react';
import './App.css';

function App() {
  const [blur, setBlur] = useState(10);
  const [opacity, setOpacity] = useState(0.2);
  const [color, setColor] = useState('#ffffff');
  const [borderRadius, setBorderRadius] = useState(16);
  const [outline, setOutline] = useState(0.3);
  const [copied, setCopied] = useState(false);

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  };

  const rgb = hexToRgb(color);
  const backgroundValue = `rgba(${rgb}, ${opacity})`;
  const borderValue = `1px solid rgba(${rgb}, ${outline})`;

  const cssString = `/* Glassmorphism CSS */
background: ${backgroundValue};
border-radius: ${borderRadius}px;
box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: ${borderValue};`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Glassmorphism Generator</h1>
        <p>Create stunning frosted glass effects instantly.</p>
      </header>

      <div className="generator-layout">
        {/* Preview Panel */}
        <div className="preview-panel">
          {/* Decorative shapes behind the glass */}
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          
          <div 
            className="glass-card" 
            style={{
              background: backgroundValue,
              borderRadius: `${borderRadius}px`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              backdropFilter: `blur(${blur}px)`,
              border: borderValue,
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h2>Frosted Glass</h2>
            <p>Customize me using the controls below!</p>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="controls-panel">
          <div className="control-group">
            <label>
              <span>Blur</span>
              <span>{blur}px</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="40" 
              step="1" 
              value={blur} 
              onChange={(e) => setBlur(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>
              <span>Transparency</span>
              <span>{Math.round(opacity * 100)}%</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={opacity} 
              onChange={(e) => setOpacity(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>
              <span>Border Radius</span>
              <span>{borderRadius}px</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="100" 
              step="1" 
              value={borderRadius} 
              onChange={(e) => setBorderRadius(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>
              <span>Outline Opacity</span>
              <span>{Math.round(outline * 100)}%</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={outline} 
              onChange={(e) => setOutline(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>
              <span>Glass Color</span>
              <span>{color}</span>
            </label>
            <input 
              type="color" 
              value={color} 
              onChange={(e) => setColor(e.target.value)}
            />
          </div>

          <div className="output-panel">
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <pre>{cssString}</pre>  
          </div>
        </div>
      </div>

      <footer className="footer-info">
        <div className="developer-details">
          <p>Created by: <strong>Pratik Sonje</strong></p>
          <p>Contact: <a href="mailto:pratiksonje25@gmail.com" style={{color: '#f5f5f7'}}>pratiksonje25@gmail.com</a></p>
        </div>
        <a 
          href="https://digitalheroesco.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="dh-button"
        >
          Built for Digital Heroes
        </a>
      </footer>
    </div>
  );
}

export default App;
