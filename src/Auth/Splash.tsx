import "./Splash.css";
import { useEffect, useState } from "react";
import { Sparkles, Heart, Flower2, Circle } from "lucide-react";

export default function Splash() {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const stages = [
    "Initializing Wedding Suite...",
    "Loading Venue Templates...",
    "Preparing Guest Management...",
    "Finalizing Experience..."
  ];

  useEffect(() => {
    // Simulate loading with stages
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.random() * 8 + 2;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    // Update stage based on progress
    const stageInterval = setInterval(() => {
      setStage(prev => {
        const newStage = Math.floor(progress / 25);
        return Math.min(newStage, 3);
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(stageInterval);
    };
  }, [progress]);

  return (
    <div className="splash-container">
      {/* Luxury Background Elements */}
      <div className="luxury-bg-gradient"></div>
      <div className="marble-texture"></div>
      <div className="gold-dust"></div>
      
      {/* Animated Flower Petals */}
      <div className="flower-petals">
        {Array.from({ length: 30 }, (_, i) => (
          <div 
            key={`petal-${i}`} 
            className="flower-petal"
            style={{
              '--delay': `${i * 0.2}s`,
              '--x-start': `${Math.random() * 100}vw`,
              '--x-end': `${Math.random() * 100}vw`,
            } as React.CSSProperties}
          >
            <Flower2 size={16} />
          </div>
        ))}
      </div>

      {/* Floating Diamond Particles */}
      <div className="diamond-particles">
        {Array.from({ length: 15 }, (_, i) => (
          <div 
            key={`diamond-${i}`} 
            className="diamond-particle"
            style={{
              '--delay': `${i * 0.3}s`,
              '--size': `${Math.random() * 20 + 10}px`,
            } as React.CSSProperties}
          >
            <Sparkles size={12} />
          </div>
        ))}
      </div>

      {/* Elegant Circles */}
      <div className="elegant-circle circle-1"></div>
      <div className="elegant-circle circle-2"></div>
      <div className="elegant-circle circle-3"></div>

      {/* Main Content Container */}
      <div className="splash-content-wrapper">
        <div className="splash-content">
          
          {/* Logo with Ring Animation */}
          <div className="luxury-logo-container">
            <div className="ring-animation">
              <div className="ring ring-outer"></div>
              <div className="ring ring-inner"></div>
              <div className="ring ring-center"></div>
            </div>
            
            <div className="logo-sparkle">
              <Sparkles className="sparkle-icon" size={24} />
            </div>
            
            <div className="luxury-logo">
              <div className="logo-icon">
                <div className="wedding-ring">
                  <Circle className="ring-circle" size={40} strokeWidth={1} />
                  <div className="ring-diamond">
                    <Sparkles size={16} />
                  </div>
                </div>
              </div>
              <div className="logo-glow"></div>
            </div>
            
            <div className="logo-hearts">
              <Heart className="heart-icon left" size={20} />
              <Heart className="heart-icon right" size={20} />
            </div>
          </div>

          {/* Premium Title */}
          <div className="title-section">
            <h1 className="splash-title">
              <span className="title-line line-1">Elegant</span>
              <span className="title-line line-2">Wedding</span>
              <span className="title-line line-3">Planner</span>
            </h1>
            <div className="title-underline"></div>
            <p className="splash-subtitle">
              Where Dreams Become Timeless Memories
            </p>
          </div>

          {/* Loading Progress Section */}
          <div className="loading-section">
            {/* Stage Indicator */}
            <div className="stage-indicator">
              <div className="stage-dots">
                {stages.map((_, index) => (
                  <div 
                    key={index} 
                    className={`stage-dot ${index <= stage ? 'active' : ''} ${index === stage ? 'current' : ''}`}
                  >
                    <div className="dot-inner"></div>
                  </div>
                ))}
              </div>
              <div className="stage-label">
                <p className="stage-text">{stages[stage]}</p>
              </div>
            </div>

            {/* Luxury Progress Bar */}
            <div className="luxury-progress">
              <div className="progress-track">
                <div 
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                >
                  <div className="progress-shine"></div>
                  <div className="progress-sparkles">
                    <Sparkles size={10} />
                  </div>
                </div>
                <div className="progress-percentage">
                  {Math.round(progress)}%
                </div>
              </div>
              
              <div className="progress-milestones">
                <span className="milestone">💒 Venue</span>
                <span className="milestone">👰 Bride</span>
                <span className="milestone">🤵 Groom</span>
                <span className="milestone">🎉 Celebration</span>
              </div>
            </div>

            {/* Features Preview */}
            <div className="features-preview">
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="icon-emoji">📋</span>
                </div>
                <span className="feature-name">Guest List</span>
                <div className="feature-status active"></div>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="icon-emoji">💰</span>
                </div>
                <span className="feature-name">Budget</span>
                <div className={`feature-status ${progress > 33 ? 'active' : ''}`}></div>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="icon-emoji">📅</span>
                </div>
                <span className="feature-name">Timeline</span>
                <div className={`feature-status ${progress > 66 ? 'active' : ''}`}></div>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="icon-emoji">🎨</span>
                </div>
                <span className="feature-name">Design</span>
                <div className={`feature-status ${progress > 90 ? 'active' : ''}`}></div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="decorative-border top"></div>
          <div className="decorative-border bottom"></div>
        </div>
      </div>

      {/* Footer with Stats */}
      <div className="splash-footer">
        <div className="footer-stats">
          <div className="stat-item">
            <span className="stat-number">5,000+</span>
            <span className="stat-label">Happy Couples</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Support</span>
          </div>
        </div>
        <p className="footer-text">
          Crafting unforgettable weddings since 2015 • © Elegant Events
        </p>
      </div>

      {/* Floating Hearts */}
      <div className="floating-hearts-container">
        {Array.from({ length: 25 }, (_, i) => (
          <div 
            key={`heart-${i}`} 
            className="luxury-heart"
            style={{
              '--delay': `${i * 0.4}s`,
              '--size': `${Math.random() * 24 + 16}px`,
              '--x': `${Math.random() * 100}vw`,
              '--duration': `${Math.random() * 10 + 15}s`,
            } as React.CSSProperties}
          >
            <Heart size={20} />
          </div>
        ))}
      </div>

      {/* Completion Animation */}
      {progress === 100 && (
        <div className="completion-animation">
          <div className="celebration-confetti"></div>
          <div className="completion-message">
            <Sparkles className="sparkle-celebration" size={32} />
            <span>Ready to begin your journey!</span>
            <Sparkles className="sparkle-celebration" size={32} />
          </div>
        </div>
      )}
    </div>
  );
}