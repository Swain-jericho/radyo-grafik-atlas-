import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '@/App.css';
import Homepage from './pages/Homepage';
import CategoryPage from './pages/CategoryPage';
import TopicPage from './pages/TopicPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/topic/:topicId" element={<TopicPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;