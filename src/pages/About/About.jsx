import React from 'react'
import Card from '../../components/Card/Card'
import './About.css'

const About = () => {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      image: '👩‍⚕️',
      bio: '20+ years of experience in healthcare management'
    },
    {
      name: 'John Smith',
      role: 'CEO',
      image: '👨‍💼',
      bio: 'Healthcare technology innovator and entrepreneur'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Head of Telemedicine',
      image: '👨‍⚕️',
      bio: 'Pioneer in remote healthcare solutions'
    },
    {
      name: 'Emily Davis',
      role: 'Director of Operations',
      image: '👩‍💼',
      bio: 'Expert in healthcare operations and patient care'
    }
  ]

  const values = [
    {
      icon: '❤️',
      title: 'Patient-Centered',
      description: 'Your health and comfort are our top priorities'
    },
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'Committed to the highest standards of medical care'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'Transparent, honest, and ethical in all our practices'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Leveraging technology to improve healthcare delivery'
    }
  ]

  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About QuickCare Medical</h1>
          <p>Transforming healthcare through technology and compassion</p>
        </div>
      </div>

      <div className="container">
        {/* Mission & Vision */}
        <section className="mission-section">
          <div className="mission-grid">
            <Card>
              <div className="mission-card">
                <h2>🎯 Our Mission</h2>
                <p>
                  To provide accessible, affordable, and high-quality healthcare services to everyone, 
                  everywhere. We believe that distance and time should never be barriers to receiving 
                  excellent medical care.
                </p>
              </div>
            </Card>
            <Card>
              <div className="mission-card">
                <h2>🔭 Our Vision</h2>
                <p>
                  To become the world's most trusted digital healthcare platform, revolutionizing 
                  how people access medical services and manage their health through innovative 
                  technology and compassionate care.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Our Story */}
        <section className="story-section">
          <Card>
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                QuickCare Medical was founded in 2020 with a simple yet powerful vision: to make 
                quality healthcare accessible to everyone. Our founders, a team of healthcare 
                professionals and technology experts, recognized the growing need for convenient, 
                reliable, and patient-centered medical services.
              </p>
              <p>
                What started as a small telemedicine platform has grown into a comprehensive 
                healthcare ecosystem serving over 50,000 patients. We've partnered with 500+ 
                certified doctors and specialists, built state-of-the-art technology, and 
                continuously innovated to meet the evolving needs of our patients.
              </p>
              <p>
                Today, QuickCare Medical stands at the forefront of digital healthcare, offering 
                services ranging from online consultations to emergency care, all while maintaining 
                our commitment to quality, accessibility, and patient satisfaction.
              </p>
            </div>
          </Card>
        </section>

        {/* Our Values */}
        <section className="values-section">
          <h2 className="section-title text-center">Our Core Values</h2>
          <div className="values-grid">
            {values.map(value => (
              <Card key={value.title} hover>
                <div className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="team-section">
          <h2 className="section-title text-center">Meet Our Team</h2>
          <p className="section-subtitle text-center">
            Led by experienced healthcare professionals and technology experts
          </p>
          <div className="team-grid">
            {team.map(member => (
              <Card key={member.name} hover>
                <div className="team-card">
                  <div className="team-image">{member.image}</div>
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="certifications-section">
          <Card>
            <div className="certifications-content">
              <h2>Certifications & Accreditations</h2>
              <div className="certifications-grid">
                <div className="cert-item">
                  <div className="cert-icon">🏆</div>
                  <div>
                    <h4>HIPAA Compliant</h4>
                    <p>Fully compliant with healthcare data protection standards</p>
                  </div>
                </div>
                <div className="cert-item">
                  <div className="cert-icon">✅</div>
                  <div>
                    <h4>ISO 9001:2015</h4>
                    <p>Certified quality management system</p>
                  </div>
                </div>
                <div className="cert-item">
                  <div className="cert-icon">🔒</div>
                  <div>
                    <h4>SOC 2 Type II</h4>
                    <p>Secure data handling and privacy protection</p>
                  </div>
                </div>
                <div className="cert-item">
                  <div className="cert-icon">🌟</div>
                  <div>
                    <h4>JCI Accredited</h4>
                    <p>International healthcare quality standards</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <div className="stats-grid-about">
            <div className="stat-item">
              <h3>50,000+</h3>
              <p>Happy Patients</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Expert Doctors</p>
            </div>
            <div className="stat-item">
              <h3>100,000+</h3>
              <p>Consultations</p>
            </div>
            <div className="stat-item">
              <h3>99.5%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About

