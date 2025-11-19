import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Home.css'

const Home = () => {
  const navigate = useNavigate()

  const services = [
    {
      id: 1,
      icon: '🚑',
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response times'
    },
    {
      id: 2,
      icon: '💊',
      title: 'Pharmacy',
      description: 'Online pharmacy with home delivery of medicines'
    },
    {
      id: 3,
      icon: '🩺',
      title: 'Consultations',
      description: 'Video consultations with experienced doctors'
    },
    {
      id: 4,
      icon: '🔬',
      title: 'Diagnostics',
      description: 'Advanced diagnostic services and lab tests'
    },
    {
      id: 5,
      icon: '📱',
      title: 'Telemedicine',
      description: 'Remote healthcare services from anywhere'
    },
    {
      id: 6,
      icon: '❤️',
      title: 'Health Records',
      description: 'Secure digital health records management'
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      text: 'QuickCare has been a lifesaver! The doctors are professional and the service is incredibly fast.',
      role: 'Patient'
    },
    {
      id: 2,
      name: 'Michael Chen',
      rating: 5,
      text: 'The voice assistant feature makes it so easy to book appointments. Highly recommended!',
      role: 'Patient'
    },
    {
      id: 3,
      name: 'Emily Davis',
      rating: 5,
      text: 'Outstanding telemedicine platform. I can consult with specialists from home.',
      role: 'Patient'
    }
  ]

  const features = [
    {
      icon: '⚡',
      title: 'Fast Service',
      description: 'Quick appointments and rapid response'
    },
    {
      icon: '👨‍⚕️',
      title: 'Expert Doctors',
      description: 'Certified and experienced professionals'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your health data is fully protected'
    },
    {
      icon: '💰',
      title: 'Affordable',
      description: 'Quality healthcare at fair prices'
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text fade-in">
              <h1>Your Health, <span className="highlight">Our Priority</span></h1>
              <p className="hero-description">
                Access quality healthcare services from the comfort of your home. 
                Book appointments, consult with doctors, and manage your health records - all in one place.
              </p>
              <div className="hero-actions">
                <Button size="large" onClick={() => navigate('/doctors')}>
                  Find a Doctor
                </Button>
                <Button variant="secondary" size="large" onClick={() => navigate('/services')}>
                  Our Services
                </Button>
              </div>
              
              <div className="hero-stats">
                <div className="stat">
                  <h3>500+</h3>
                  <p>Expert Doctors</p>
                </div>
                <div className="stat">
                  <h3>50K+</h3>
                  <p>Happy Patients</p>
                </div>
                <div className="stat">
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>
              </div>
            </div>
            
            <div className="hero-image fade-in">
              <div className="hero-image-placeholder">
                <svg viewBox="0 0 500 500" fill="none">
                  <circle cx="250" cy="250" r="200" fill="#2ECC71" opacity="0.1"/>
                  <circle cx="250" cy="250" r="150" fill="#2ECC71" opacity="0.2"/>
                  <circle cx="250" cy="250" r="100" fill="#2ECC71" opacity="0.3"/>
                  <text x="250" y="260" textAnchor="middle" fontSize="80" fill="#2ECC71">🏥</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title text-center">Why Choose QuickCare?</h2>
          <p className="section-subtitle text-center">
            We provide the best healthcare experience with modern technology
          </p>
          
          <div className="features-grid">
            {features.map(feature => (
              <Card key={feature.title} hover>
                <div className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title text-center">Our Services</h2>
          <p className="section-subtitle text-center">
            Comprehensive healthcare services tailored to your needs
          </p>
          
          <div className="services-grid">
            {services.map(service => (
              <Card key={service.id} hover>
                <div className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                  <Button variant="outline" size="small">Learn More</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title text-center">What Our Patients Say</h2>
          <p className="section-subtitle text-center">
            Real stories from real people
          </p>
          
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <Card key={testimonial.id}>
                <div className="testimonial-card">
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <h5>{testimonial.name}</h5>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Book your appointment now and experience quality healthcare</p>
            <Button size="large" onClick={() => navigate('/appointment')}>
              Book Appointment
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

