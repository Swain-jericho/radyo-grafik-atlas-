import React, { useState } from 'react';

const FlowchartViewer = ({ content }) => {
  const [currentNode, setCurrentNode] = useState(content.startNode);
  const [showArrow, setShowArrow] = useState(false);
  const [history, setHistory] = useState([content.startNode]);

  const handleOptionClick = (nextNodeId) => {
    setShowArrow(true);
    
    setTimeout(() => {
      const nextNode = content.nodes[nextNodeId];
      setCurrentNode(nextNode);
      setHistory([...history, nextNode]);
      setShowArrow(false);
    }, 600);
  };

  const handleReset = () => {
    setCurrentNode(content.startNode);
    setHistory([content.startNode]);
    setShowArrow(false);
  };

  return (
    <div className="flowchart-container" data-testid="flowchart-container">
      <div className="flowchart-content">
        <div className={`flowchart-node ${currentNode ? 'active' : ''}`} data-testid="flowchart-node">
          {currentNode?.type === 'result' ? (
            <>
              <div className="flowchart-result" data-testid="flowchart-result">
                <h4>{currentNode.diagnosis}</h4>
                <p>{currentNode.description}</p>
                {currentNode.image && (
                  <img
                    src={currentNode.image}
                    alt={currentNode.diagnosis}
                    className="flowchart-image"
                  />
                )}
                {currentNode.treatment && (
                  <p style={{ marginTop: '1rem', fontWeight: '600' }}>
                    <strong>Treatment:</strong> {currentNode.treatment}
                  </p>
                )}
              </div>
              <button
                className="flowchart-reset"
                onClick={handleReset}
                data-testid="flowchart-reset"
              >
                Start Over
              </button>
            </>
          ) : (
            <>
              <p className="flowchart-question">{currentNode?.question}</p>
              <div className="flowchart-options">
                {currentNode?.options?.map((option, index) => (
                  <button
                    key={index}
                    className={`flowchart-button ${option.label.toLowerCase()}`}
                    onClick={() => handleOptionClick(option.next)}
                    data-testid={`flowchart-option-${option.label.toLowerCase()}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        {showArrow && (
          <div className="flowchart-arrow" data-testid="flowchart-arrow">
            ↓
          </div>
        )}
      </div>
    </div>
  );
};

export default FlowchartViewer;