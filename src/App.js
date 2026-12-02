import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig, LayoutGroup } from "framer-motion";
import './App.css';
import Navbar from './components/Navbar';
import Movies from './components/Movies';
import Footer from './components/Footer';
import SingleMovie from './components/SingleMovie';
import ViewMovie from './components/ViewMovie';
import WatchlistPage from './components/WatchlistPage';
import ReelsPage from './components/ReelsPage';
import GroupMatchPage from './components/GroupMatchPage';
import CinemaUniverse3D from './components/three/CinemaUniverse3D';
import PersonPage from './components/PersonPage';
import DailyModal from './components/Daily_Modal';
import TheaterCurtain from './components/TheaterCurtain';
import { Analytics } from '@vercel/analytics/react';
const App = () => 
{

  return (
    <MotionConfig reducedMotion="user">
    <LayoutGroup>
    <BrowserRouter>
    <div className='App'>
    <TheaterCurtain/>
    <Navbar/>
    <DailyModal/>
    <Routes>
    <Route index element={<Movies/>} />
    <Route path='/movie/:id' element={<SingleMovie />} />
    <Route path='/movie_all/:type' element={<ViewMovie />} />
    <Route path='/watchlist' element={<WatchlistPage />} />
    <Route path='/reels' element={<ReelsPage />} />
    <Route path='/match' element={<GroupMatchPage />} />
    <Route path='/universe' element={<CinemaUniverse3D />} />
    <Route path='/person/:id' element={<PersonPage />} />
    </Routes>
    </div>
    <Analytics />
    <Footer/>
    </BrowserRouter>
    </LayoutGroup>
    </MotionConfig>
  )
}

export default App
