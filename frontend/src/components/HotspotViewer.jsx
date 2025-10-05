import React, { useState } from 'react';

const HotspotViewer = ({ content }) => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  const handleHotspotClick = (hotspot) => {
    setActiveHotspot(hotspot);
  };

  const closePanel = () => {
    setActiveHotspot(null);
  };

  return (
    <>
      <div className="hotspot-container" data-testid="hotspot-container">
        <div className="hotspot-image-wrapper">
          <img
            src={content.mainImage}
            alt="Radiograph"
            className="hotspot-image"
          />
          {content.hotspots.map(hotspot => (
            <div
              key={hotspot.id}
              className="hotspot"
              style={{
                left: `${hotspot.x}%`,
                top: `${hotspot.y}%`
              }}
              onClick={() => handleHotspotClick(hotspot)}
              data-testid={`hotspot-${hotspot.id}`}
            >
              <span className="hotspot-tooltip">{hotspot.label}</span>
              +
            </div>
          ))}
        </div>
      </div>

      {/* Side Panel */}
      <div className={`hotspot-panel ${activeHotspot ? 'active' : ''}`} data-testid="hotspot-panel">
        {activeHotspot && (
          <>
            <div className="hotspot-panel-header">
              <h3 className="hotspot-panel-title">{activeHotspot.label}</h3>
              <button
                className="hotspot-panel-close"
                onClick={closePanel}
                data-testid="hotspot-panel-close"
              >
                ×
              </button>
            </div>
            <div className="hotspot-panel-body">
              <p className="hotspot-panel-text">{activeHotspot.description}</p>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default HotspotViewer;