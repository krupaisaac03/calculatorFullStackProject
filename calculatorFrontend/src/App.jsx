import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Register from './components/Register';
import Login from './components/Login';
import Calculator from './components/Calculator';
import History from './components/History';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
};

export default App;