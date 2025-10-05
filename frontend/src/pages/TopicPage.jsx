import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { categories, topicsData } from '../data/content';
import HotspotViewer from '../components/HotspotViewer';
import ComparisonSlider from '../components/ComparisonSlider';
import FlowchartViewer from '../components/FlowchartViewer';
import TabbedContent from '../components/TabbedContent';

const TopicPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const topicData = topicsData[topicId];

  if (!topicData) {
    return (
      <div className="topic-page">
        <nav className="navbar">
          <div className="navbar-content">
            <Link to="/" className="navbar-logo">
              <div className="navbar-logo-icon">🦷</div>
              <span className="navbar-title">Radio-Graphic</span>
            </Link>
          </div>
        </nav>
        <div className="main-content">
          <h2>Topic not found</h2>
          <p>This topic is not yet available or under development.</p>
          <button onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  const category = categories.find(cat => cat.id === topicData.categoryId);

  return (
    <div className="topic-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">🦷</div>
            <span className="navbar-title">Radio-Graphic</span>
          </Link>
          <div className="navbar-nav">
            <Link to="/" className="nav-link">Home</Link>
            {category && (
              <Link to={`/category/${category.id}`} className="nav-link">
                {category.number}. {category.title.split(':')[0]}
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Topic Header */}
      <section className="topic-header">
        <div className="topic-header-content">
          <div className="topic-breadcrumb">
            <Link to="/">Home</Link> / 
            {category && (
              <>
                <Link to={`/category/${category.id}`}> {category.number}. {category.title.split(':')[0]}</Link> / 
              </>
            )}
            <span> {topicData.title}</span>
          </div>
          <h1 className="topic-header-title">{topicData.title}</h1>
          <p className="topic-header-description">{topicData.description}</p>
        </div>
      </section>

      {/* Topic Content */}
      <div className="topic-content">
        {topicData.type === 'hotspot' && (
          <HotspotViewer content={topicData.content} />
        )}
        {topicData.type === 'comparison' && (
          <ComparisonSlider content={topicData.content} />
        )}
        {topicData.type === 'flowchart' && (
          <FlowchartViewer content={topicData.content} />
        )}
        {topicData.type === 'tabs' && (
          <TabbedContent content={topicData.content} />
        )}
      </div>
    </div>
  );
};

export default TopicPage;