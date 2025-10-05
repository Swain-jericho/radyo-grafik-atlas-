import React, { useState, useRef } from 'react';

const ComparisonSlider = ({ content }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeLabel, setActiveLabel] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    setSliderPosition(clampedPercentage);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    setSliderPosition(clampedPercentage);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleMouseUp);
      return () => {
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchend', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="comparison-container" data-testid="comparison-container">
      <div
        className="comparison-wrapper"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        <div className="comparison-images">
          <img
            src={content.leftImage}
            alt={content.leftTitle}
            className="comparison-image comparison-image-left"
          />
          <img
            src={content.rightImage}
            alt={content.rightTitle}
            className="comparison-image comparison-image-right"
            style={{
              clipPath: `inset(0 0 0 ${sliderPosition}%)`
            }}
          />
        </div>
        <div
          className="comparison-slider"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
          data-testid="comparison-slider"
        >
          <div className="comparison-handle">
            <span>⇄</span>
          </div>
        </div>
      </div>

      <div className="comparison-labels">
        <div
          className={`comparison-label ${activeLabel === 'left' ? 'active' : ''}`}
          onClick={() => setActiveLabel(activeLabel === 'left' ? null : 'left')}
          data-testid="comparison-label-left"
        >
          <h3 className="comparison-label-title">{content.leftTitle}</h3>
          {activeLabel === 'left' && (
            <ul className="comparison-features">
              {content.leftFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          )}
        </div>
        <div
          className={`comparison-label ${activeLabel === 'right' ? 'active' : ''}`}
          onClick={() => setActiveLabel(activeLabel === 'right' ? null : 'right')}
          data-testid="comparison-label-right"
        >
          <h3 className="comparison-label-title">{content.rightTitle}</h3>
          {activeLabel === 'right' && (
            <ul className="comparison-features">
              {content.rightFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComparisonSlider;