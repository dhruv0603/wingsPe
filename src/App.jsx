import React from 'react';
import { Routes } from '../node_modules/react-router-dom';
import { Route } from '../node_modules/react-router-dom';
import './App.css'
import Home from './component/Home.jsx';

function App() {

  return (
    <Routes>
      <Route path='/' element={<Home></Home>} />
    </Routes>
  )
}

export default App;
