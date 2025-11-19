import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Appointment.css'

const Appointment = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const selectedDoctor = location.state?.doctor

  const [formData, setFormData] = useState({
    doctor: selectedDoctor?.name || '',
    date: '',
    time: '',
    patientName: '',
    email: '',
    phone: '',
    symptoms: '',
    type: 'in-person'
  })

  const [isListening, setIsListening] = useState(false)
  const [currentField, setCurrentField] = useState('')

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const startVoiceInput = (fieldName) => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      setCurrentField(fieldName)
      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => {
        setIsListening(false)
        setCurrentField('')
      }
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setFormData(prev => ({
          ...prev,
          [fieldName]: transcript
        }))
      }
      
      recognition.start()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Voice confirmation
    if ('speechSynthesis' in window) {
      const confirmText = `Appointment booked with ${formData.doctor} on ${formData.date} at ${formData.time}`
      const utterance = new SpeechSynthesisUtterance(confirmText)
      window.speechSynthesis.speak(utterance)
    }
    
    alert(`Appointment booked successfully!\n\nDoctor: ${formData.doctor}\nDate: ${formData.date}\nTime: ${formData.time}`)
    navigate('/dashboard')
  }

  return (
    <div className="appointment-page">
      <div className="page-header">
        <div className="container">
          <h1>Book an Appointment</h1>
          <p>Fill in the details below to schedule your visit</p>
        </div>
      </div>

      <div className="container">
        <div className="appointment-content">
          <div className="appointment-form-section">
            <Card>
              <form onSubmit={handleSubmit} className="appointment-form">
                <h3>Appointment Details</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Select Doctor *</label>
                    <select
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a doctor</option>
                      <option>Dr. Sarah Johnson - Cardiologist</option>
                      <option>Dr. Michael Chen - Dermatologist</option>
                      <option>Dr. Emily Davis - Pediatrician</option>
                      <option>Dr. James Wilson - Neurologist</option>
                      <option>Dr. Lisa Anderson - Orthopedic</option>
                      <option>Dr. Robert Taylor - General Physician</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Appointment Type *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="in-person">In-Person Visit</option>
                      <option value="video">Video Consultation</option>
                      <option value="phone">Phone Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Preferred Time *</label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select time</option>
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <h3>Patient Information</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <div className="input-with-voice">
                      <input
                        type="text"
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                      <button
                        type="button"
                        className={`voice-input-btn ${isListening && currentField === 'patientName' ? 'listening' : ''}`}
                        onClick={() => startVoiceInput('patientName')}
                        title="Voice Input"
                      >
                        🎤
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Symptoms / Reason for Visit</label>
                  <div className="input-with-voice">
                    <textarea
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleChange}
                      placeholder="Describe your symptoms or reason for consultation"
                      rows="4"
                    />
                    <button
                      type="button"
                      className={`voice-input-btn ${isListening && currentField === 'symptoms' ? 'listening' : ''}`}
                      onClick={() => startVoiceInput('symptoms')}
                      title="Voice Input"
                    >
                      🎤
                    </button>
                  </div>
                </div>

                <div className="form-actions">
                  <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="large">
                    Book Appointment
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          <div className="appointment-info">
            <Card>
              <div className="info-card">
                <h4>📋 Before Your Appointment</h4>
                <ul>
                  <li>Arrive 15 minutes early for registration</li>
                  <li>Bring your ID and insurance card</li>
                  <li>List all current medications</li>
                  <li>Prepare questions for your doctor</li>
                </ul>
              </div>
            </Card>

            <Card>
              <div className="info-card">
                <h4>💡 Helpful Tips</h4>
                <ul>
                  <li>Use voice input for faster form filling</li>
                  <li>Video consultations save travel time</li>
                  <li>Morning slots usually have less wait time</li>
                  <li>You'll receive email confirmation</li>
                </ul>
              </div>
            </Card>

            <Card>
              <div className="info-card emergency-card">
                <h4>🚨 Emergency?</h4>
                <p>If this is a medical emergency, please call 911 immediately.</p>
                <Button variant="primary" fullWidth>
                  Call Emergency
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Appointment

