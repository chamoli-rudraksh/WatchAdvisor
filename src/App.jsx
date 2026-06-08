import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Assessment from './pages/Assessment';
import Results from './pages/Results';

import Header from './components/Header';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.pageContainer}>
        <Header />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
