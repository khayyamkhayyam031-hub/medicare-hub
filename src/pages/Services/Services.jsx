import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Services.css'

const Services = () => {
  const navigate = useNavigate()

  const services = [
    {
      id: 1,
      icon: '🚑',
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response. Our dedicated team is always ready to handle critical situations.',
      features: ['Immediate Response', 'Expert Staff', 'Advanced Equipment', 'Ambulance Service'],
      price: 'Varies'
    },
    {
      id: 2,
      icon: '🩺',
      title: 'Online Consultation',
      description: 'Connect with experienced doctors through video calls from the comfort of your home.',
      features: ['Video Calls', 'Chat Support', 'E-Prescriptions', 'Follow-up Care'],
      price: 'From $50'
    },
    {
      id: 3,
      icon: '🔬',
      title: 'Diagnostics & Lab Tests',
      description: 'Comprehensive diagnostic services with state-of-the-art equipment and accurate results.',
      features: ['Blood Tests', 'X-Ray', 'MRI & CT Scan', 'Home Collection'],
      price: 'From $30'
    },
    {
      id: 4,
      icon: '💊',
      title: 'Pharmacy Delivery',
      description: 'Order medicines online and get them delivered to your doorstep within hours.',
      features: ['Wide Range', 'Genuine Medicines', 'Fast Delivery', 'Prescription Upload'],
      price: 'Free Delivery'
    },
    {
      id: 5,
      icon: '📱',
      title: 'Telemedicine',
      description: 'Remote healthcare services including monitoring, consultations, and follow-ups.',
      features: ['Remote Monitoring', 'Health Tracking', 'Regular Check-ins', 'Care Plans'],
      price: 'From $40'
    },
    {
      id: 6,
      icon: '❤️',
      title: 'Health Records',
      description: 'Secure digital storage of all your medical records accessible anytime, anywhere.',
      features: ['Cloud Storage', 'Easy Access', 'Secure & Private', 'Share with Doctors'],
      price: 'Free'
    },
    {
      id: 7,
      icon: '🏥',
      title: 'Hospital Booking',
      description: 'Book beds, OT slots, and other hospital facilities in advance.',
      features: ['Multiple Hospitals', 'Real-time Availability', 'Priority Booking', 'Payment Plans'],
      price: 'Varies'
    },
    {
      id: 8,
      icon: '👶',
      title: 'Maternal Care',
      description: 'Complete care for expectant mothers including consultations and monitoring.',
      features: ['Prenatal Care', 'Delivery Support', 'Postnatal Care', 'Baby Care'],
      price: 'Packages Available'
    },
    {
      id: 9,
      icon: '🧘',
      title: 'Wellness Programs',
      description: 'Personalized wellness and fitness programs designed by health experts.',
      features: ['Diet Plans', 'Exercise Routines', 'Mental Health', 'Progress Tracking'],
      price: 'From $25/month'
    }
  ]

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive healthcare solutions tailored to your needs</p>
        </div>
      </div>

      <div className="container">
        <div className="services-intro">
          <Card>
            <div className="intro-content">
              <h2>Quality Healthcare at Your Fingertips</h2>
              <p>
                At QuickCare Medical, we offer a wide range of medical services designed to provide 
                you with convenient, accessible, and high-quality healthcare. From emergency care to 
                wellness programs, we've got you covered.
              </p>
            </div>
          </Card>
        </div>

        <div className="services-grid-page">
          {services.map(service => (
            <Card key={service.id} hover>
              <div className="service-card-detailed">
                <div className="service-header">
                  <div className="service-icon-large">{service.icon}</div>
                  <h3>{service.title}</h3>
                </div>
                
                <p className="service-description">{service.description}</p>
                
                <div className="service-features">
                  <h4>Features:</h4>
                  <ul>
                    {service.features.map((feature, index) => (
                      <li key={index}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M13.5 4.5L6 12L2.5 8.5" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="service-footer">
                  <span className="service-price">{service.price}</span>
                  <Button 
                    variant="primary" 
                    size="small"
                    onClick={() => navigate('/appointment')}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="services-cta">
          <Card>
            <div className="cta-content">
              <h2>Need Help Choosing?</h2>
              <p>Our team is here to help you find the right service for your needs</p>
              <div className="cta-actions">
                <Button size="large" onClick={() => navigate('/doctors')}>
                  Talk to a Doctor
                </Button>
                <Button variant="secondary" size="large">
                  Contact Support
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Services

