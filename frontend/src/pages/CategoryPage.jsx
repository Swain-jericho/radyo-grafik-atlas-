import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { categories } from '../data/content';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const category = categories.find(cat => cat.id === categoryId);

  if (!category) {
    return (
      <div className="category-page">
        <nav className="navbar">
          <div className="navbar-content">
            <Link to="/" className="navbar-logo">
              <div className="navbar-logo-icon">🦷</div>
              <span className="navbar-title">Radio-Graphic</span>
            </Link>
          </div>
        </nav>
        <div className="main-content">
          <h2>Category not found</h2>
          <button onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">🦷</div>
            <span className="navbar-title">Radio-Graphic</span>
          </Link>
          <div className="navbar-nav">
            <Link to="/" className="nav-link">Home</Link>
          </div>
        </div>
      </nav>

      {/* Category Hero */}
      <section className="category-hero">
        <div className="category-hero-content">
          <div className="category-hero-number">{category.number}</div>
          <h1 className="category-hero-title">{category.title}</h1>
          <p className="category-hero-description">{category.description}</p>
        </div>
      </section>

      {/* Topics List */}
      <div className="topics-content">
        <h2 className="section-title">Topics in this Category</h2>
        <div className="topics-grid">
          {category.topics.map((topic, index) => (
            <Link
              key={topic.id}
              to={`/topic/${topic.id}`}
              className="topic-card"
            >
              <div className="topic-icon-container">
                {topic.type === 'hotspot' && '📍'}
                {topic.type === 'comparison' && '⚖️'}
                {topic.type === 'flowchart' && '🔄'}
                {topic.type === 'tabs' && '📑'}
                {topic.type === 'basic' && '📄'}
              </div>
              <div className="topic-info">
                <h3 className="topic-title">{topic.title}</h3>
                <p className="topic-subtitle">
                  {topic.type === 'hotspot' && 'Interactive Hotspots'}
                  {topic.type === 'comparison' && 'Comparison Slider'}
                  {topic.type === 'flowchart' && 'Decision Flowchart'}
                  {topic.type === 'tabs' && 'Tabbed Content'}
                  {topic.type === 'basic' && 'Educational Content'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;