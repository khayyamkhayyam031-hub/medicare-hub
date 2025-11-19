import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import VoiceAssistant from './components/VoiceAssistant/VoiceAssistant'
import Home from './pages/Home/Home'
import Services from './pages/Services/Services'
import Doctors from './pages/Doctors/Doctors'
import DoctorProfile from './pages/DoctorProfile/DoctorProfile'
import Appointment from './pages/Appointment/Appointment'
import Consultation from './pages/Consultation/Consultation'
import About from './pages/About/About'
import Blog from './pages/Blog/Blog'
import BlogDetail from './pages/BlogDetail/BlogDetail'
import Dashboard from './pages/Dashboard/Dashboard'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
        <VoiceAssistant />
      </div>
    </Router>
  )
}

export default App

