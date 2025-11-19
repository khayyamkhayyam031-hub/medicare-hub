import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Doctors.css'

const Doctors = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [isListening, setIsListening] = useState(false)

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      experience: '15 years',
      rating: 4.9,
      reviews: 245,
      fee: 150,
      availability: 'Available Today',
      image: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      experience: '12 years',
      rating: 4.8,
      reviews: 198,
      fee: 120,
      availability: 'Available Today',
      image: '👨‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Emily Davis',
      specialty: 'Pediatrician',
      experience: '10 years',
      rating: 4.9,
      reviews: 312,
      fee: 100,
      availability: 'Available Tomorrow',
      image: '👩‍⚕️'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Neurologist',
      experience: '20 years',
      rating: 5.0,
      reviews: 428,
      fee: 200,
      availability: 'Available Today',
      image: '👨‍⚕️'
    },
    {
      id: 5,
      name: 'Dr. Lisa Anderson',
      specialty: 'Orthopedic',
      experience: '14 years',
      rating: 4.7,
      reviews: 189,
      fee: 160,
      availability: 'Available Tomorrow',
      image: '👩‍⚕️'
    },
    {
      id: 6,
      name: 'Dr. Robert Taylor',
      specialty: 'General Physician',
      experience: '18 years',
      rating: 4.8,
      reviews: 356,
      fee: 80,
      availability: 'Available Today',
      image: '👨‍⚕️'
    }
  ]

  const specialties = ['all', 'Cardiologist', 'Dermatologist', 'Pediatrician', 'Neurologist', 'Orthopedic', 'General Physician']

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setSearchTerm(transcript)
      }
      
      recognition.start()
    } else {
      alert('Voice search is not supported in your browser')
    }
  }

  return (
    <div className="doctors-page">
      <div className="page-header">
        <div className="container">
          <h1>Find Your Doctor</h1>
          <p>Search from 500+ verified medical professionals</p>
        </div>
      </div>

      <div className="container">
        <div className="doctors-content">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <Card>
              <h3>Filters</h3>
              
              <div className="filter-section">
                <h4>Specialty</h4>
                <div className="specialty-filters">
                  {specialties.map(specialty => (
                    <label key={specialty} className="filter-option">
                      <input
                        type="radio"
                        name="specialty"
                        value={specialty}
                        checked={selectedSpecialty === specialty}
                        onChange={(e) => setSelectedSpecialty(e.target.value)}
                      />
                      <span>{specialty === 'all' ? 'All Specialties' : specialty}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h4>Availability</h4>
                <label className="filter-option">
                  <input type="checkbox" />
                  <span>Available Today</span>
                </label>
                <label className="filter-option">
                  <input type="checkbox" />
                  <span>Available This Week</span>
                </label>
              </div>

              <div className="filter-section">
                <h4>Price Range</h4>
                <input type="range" min="0" max="300" className="price-slider" />
                <div className="price-labels">
                  <span>$0</span>
                  <span>$300+</span>
                </div>
              </div>
            </Card>
          </aside>

          {/* Doctors List */}
          <div className="doctors-main">
            <div className="search-bar">
              <div className="search-input-wrapper">
                <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <button 
                  className={`voice-search-btn ${isListening ? 'listening' : ''}`}
                  onClick={startVoiceSearch}
                  title="Voice Search"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="results-info">
              <p>Found {filteredDoctors.length} doctors</p>
            </div>

            <div className="doctors-grid">
              {filteredDoctors.map(doctor => (
                <Card key={doctor.id} hover>
                  <div className="doctor-card">
                    <div className="doctor-image">{doctor.image}</div>
                    <div className="doctor-info">
                      <h3>{doctor.name}</h3>
                      <p className="specialty">{doctor.specialty}</p>
                      <p className="experience">Experience: {doctor.experience}</p>
                      
                      <div className="doctor-rating">
                        <span className="rating">⭐ {doctor.rating}</span>
                        <span className="reviews">({doctor.reviews} reviews)</span>
                      </div>
                      
                      <div className="doctor-meta">
                        <span className="fee">${doctor.fee}/session</span>
                        <span className={`availability ${doctor.availability.includes('Today') ? 'available' : ''}`}>
                          {doctor.availability}
                        </span>
                      </div>
                      
                      <div className="doctor-actions">
                        <Button 
                          variant="primary" 
                          size="small" 
                          fullWidth
                          onClick={() => navigate(`/doctors/${doctor.id}`)}
                        >
                          View Profile
                        </Button>
                        <Button 
                          variant="outline" 
                          size="small" 
                          fullWidth
                          onClick={() => navigate('/appointment', { state: { doctor } })}
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Doctors

