import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './DoctorProfile.css'

const DoctorProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock data - in real app, fetch from API based on ID
  const doctor = {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: '15 years',
    rating: 4.9,
    reviews: 245,
    fee: 150,
    availability: 'Available Today',
    image: '👩‍⚕️',
    about: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating complex heart conditions. She specializes in preventive cardiology, heart failure management, and cardiovascular disease.',
    education: [
      'MD - Harvard Medical School',
      'Residency - Johns Hopkins Hospital',
      'Fellowship - Mayo Clinic'
    ],
    specializations: [
      'Preventive Cardiology',
      'Heart Failure',
      'Coronary Artery Disease',
      'Hypertension Management',
      'Cardiac Rehabilitation'
    ],
    languages: ['English', 'Spanish', 'French'],
    awards: [
      'Best Cardiologist Award 2023',
      'Patient Choice Award 2022',
      'Excellence in Healthcare 2021'
    ]
  }

  const reviews = [
    {
      id: 1,
      patient: 'John Smith',
      rating: 5,
      date: '2025-11-10',
      comment: 'Excellent doctor! Very thorough and caring. Took time to explain everything.'
    },
    {
      id: 2,
      patient: 'Mary Johnson',
      rating: 5,
      date: '2025-11-05',
      comment: 'Dr. Johnson is amazing. She helped me manage my heart condition effectively.'
    },
    {
      id: 3,
      patient: 'Robert Davis',
      rating: 4,
      date: '2025-10-28',
      comment: 'Great experience. Very knowledgeable and professional.'
    }
  ]

  const availableSlots = {
    'Monday': ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'],
    'Tuesday': ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
    'Wednesday': ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM'],
    'Thursday': ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM'],
    'Friday': ['09:30 AM', '11:00 AM', '01:00 PM', '02:30 PM']
  }

  return (
    <div className="doctor-profile-page">
      <div className="container">
        <Button 
          variant="outline" 
          size="small"
          onClick={() => navigate('/doctors')}
          className="back-btn"
        >
          ← Back to Doctors
        </Button>

        <div className="profile-content">
          <div className="profile-main">
            <Card>
              <div className="profile-header">
                <div className="profile-image-large">{doctor.image}</div>
                <div className="profile-info">
                  <h1>{doctor.name}</h1>
                  <p className="specialty-large">{doctor.specialty}</p>
                  <div className="profile-meta">
                    <div className="meta-item">
                      <strong>⭐ {doctor.rating}</strong>
                      <span>({doctor.reviews} reviews)</span>
                    </div>
                    <div className="meta-item">
                      <strong>💼 {doctor.experience}</strong>
                      <span>Experience</span>
                    </div>
                    <div className="meta-item">
                      <strong>${doctor.fee}</strong>
                      <span>Consultation Fee</span>
                    </div>
                  </div>
                  <div className="profile-actions">
                    <Button 
                      size="large" 
                      onClick={() => navigate('/appointment', { state: { doctor } })}
                    >
                      Book Appointment
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="large"
                      onClick={() => navigate('/consultation')}
                    >
                      Video Consultation
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="profile-section">
                <h2>About</h2>
                <p>{doctor.about}</p>
              </div>
            </Card>

            <Card>
              <div className="profile-section">
                <h2>Education</h2>
                <ul className="info-list">
                  {doctor.education.map((edu, index) => (
                    <li key={index}>🎓 {edu}</li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card>
              <div className="profile-section">
                <h2>Specializations</h2>
                <div className="specializations-grid">
                  {doctor.specializations.map((spec, index) => (
                    <div key={index} className="spec-tag">{spec}</div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="profile-section">
                <h2>Patient Reviews ({reviews.length})</h2>
                <div className="reviews-list">
                  {reviews.map(review => (
                    <div key={review.id} className="review-item">
                      <div className="review-header">
                        <div>
                          <h4>{review.patient}</h4>
                          <span className="review-date">{review.date}</span>
                        </div>
                        <div className="review-rating">
                          {[...Array(review.rating)].map((_, i) => (
                            <span key={i}>⭐</span>
                          ))}
                        </div>
                      </div>
                      <p className="review-comment">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="profile-sidebar">
            <Card>
              <div className="sidebar-section">
                <h3>Languages</h3>
                <div className="languages-list">
                  {doctor.languages.map((lang, index) => (
                    <span key={index} className="language-tag">🌐 {lang}</span>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="sidebar-section">
                <h3>Awards & Recognition</h3>
                <ul className="awards-list">
                  {doctor.awards.map((award, index) => (
                    <li key={index}>🏆 {award}</li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card>
              <div className="sidebar-section">
                <h3>Available Slots</h3>
                <div className="slots-container">
                  {Object.entries(availableSlots).map(([day, slots]) => (
                    <div key={day} className="day-slots">
                      <h4>{day}</h4>
                      <div className="time-slots">
                        {slots.map(time => (
                          <button key={time} className="time-slot">{time}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="sidebar-section emergency-section">
                <h3>🚨 Need Urgent Care?</h3>
                <p>For medical emergencies, please call our 24/7 hotline</p>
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

export default DoctorProfile

