import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Accueil from './pages/Accueil'
import Destinations from './pages/Destinations'
import DestinationDetail from './pages/DestinationDetail'//Ne pas oublier tous les imports!!!

import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/destination" element={<Destinations />} />
        <Route path="/destination/:id" element={<DestinationDetail />} /> 
      </Routes>
    </>
  )
}

export default App
