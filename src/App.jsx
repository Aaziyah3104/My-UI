import './global.css';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Positivus from './pages/Positivus';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Positivus />} />
        <Route
          path="*"
          element={
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              Not Found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
export default App;