import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categories, getRandomTopic, searchTopics } from '../data/content';

const Homepage = () => {
  const [caseOfDay, setCaseOfDay] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    // Set case of the day on component mount
    setCaseOfDay(getRandomTopic());
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim()) {
      const results = searchTopics(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <div className="homepage">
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

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Radio-Graphic</h1>
          <p className="hero-subtitle">An Interactive Radiology Atlas for Dental Professionals</p>
          
          {/* Search Bar */}
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search topics, conditions, or techniques..."
              value={searchQuery}
              onChange={handleSearch}
            />
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map(result => (
                  <Link
                    key={result.id}
                    to={`/topic/${result.id}`}
                    className="search-result-item"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchResults([]);
                    }}
                  >
                    <div className="search-result-category">
                      {result.categoryNumber}. {result.categoryTitle}
                    </div>
                    <div className="search-result-title">{result.title}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        {/* Categories Section */}
        <section className="categories-section">
          <h2 className="section-title">Explore by Category</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="category-card"
              >
                <div className="category-icon">{category.icon}</div>
                <div className="category-number">{category.number}</div>
                <h3 className="category-title">{category.title}</h3>
                <p className="category-description">{category.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Case of the Day */}
        {caseOfDay && (
          <section className="case-of-day-section">
            <div className="case-header">
              <div className="case-icon">💡</div>
              <h2 className="case-title">Case of the Day</h2>
            </div>
            <div className="case-content">
              <h3 className="case-topic-title">{caseOfDay.title}</h3>
              <p className="case-category">
                {caseOfDay.categoryNumber}. {caseOfDay.categoryTitle}
              </p>
              <p className="case-description">{caseOfDay.description}</p>
            </div>
            <Link to={`/topic/${caseOfDay.id}`} className="case-button">
              Explore This Case
            </Link>
          </section>
        )}
      </main>
    </div>
  );
};

export default Homepage;