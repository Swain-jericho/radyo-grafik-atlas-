import React, { useState } from 'react';

const TabbedContent = ({ content }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs-container" data-testid="tabs-container">
      {/* Main Image if present */}
      {content.mainImage && (
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <img
            src={content.mainImage}
            alt="Main radiograph"
            style={{
              maxWidth: '100%',
              height: 'auto',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
            }}
          />
        </div>
      )}

      {/* Tabs Header */}
      <div className="tabs-header">
        {content.tabs.map((tab, index) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === index ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
            data-testid={`tab-button-${tab.id}`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      <div className="tab-content" data-testid="tab-content">
        <div
          className="tab-section"
          dangerouslySetInnerHTML={{ __html: content.tabs[activeTab].content }}
        />
      </div>
    </div>
  );
};

export default TabbedContent;