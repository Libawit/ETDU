import React from 'react'
import Footer from './components/Footer'
import TopInfo from './components/TopInfo'
import Header from './components/Header/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import News_Event from './pages/News_Event'
import MissionVision from './pages/MissionVision'
import History from './pages/History'
import Contact from './pages/Contact'
import Colleges from './pages/Colleges'
import Campus from './pages/Campus'
import Overview from './pages/Overview'

const App = () => {
  return (
    <main>
      <TopInfo />
      <Header />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/mission_vision' element={<MissionVision/>} />
        <Route path='/history' element={<History />} />
        <Route path='/campus' element={<Campus />} />
        <Route path='/colleges' element={<Colleges />} />
        <Route path='/overview' element={<Overview />} />
        <Route path='/news_event' element={<News_Event/>} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </main>
  )
}

export default App
