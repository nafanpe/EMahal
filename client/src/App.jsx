import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import NewRoute from './components/NewRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/new-route" element={<NewRoute />} />
    </Routes>
  );
}
