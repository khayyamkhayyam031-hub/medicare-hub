import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: '2025-11-25',
      time: '10:00 AM',
      type: 'In-Person',
      status: 'confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      date: '2025-11-28',
      time: '02:30 PM',
      type: 'Video Call',
      status: 'pending'
    }
  ]

  const medicalHistory = [
    {
      id: 1,
      date: '2025-11-10',
      doctor: 'Dr. Emily Davis',
      diagnosis: 'Routine Checkup',
      prescription: 'Vitamin supplements'
    },
    {
      id: 2,
      date: '2025-10-22',
      doctor: 'Dr. James Wilson',
      diagnosis: 'Migraine',
      prescription: 'Pain relievers, Rest'
    }
  ]

  const prescriptions = [
    {
      id: 1,
      medicine: 'Amoxicillin 500mg',
      dosage: '3 times daily',
      duration: '7 days',
      prescribedBy: 'Dr. Emily Davis',
      date: '2025-11-10'
    },
    {
      id: 2,
      medicine: 'Vitamin D3',
      dosage: 'Once daily',
      duration: '30 days',
      prescribedBy: 'Dr. Emily Davis',
      date: '2025-11-10'
    }
  ]

  const healthMetrics = {
    bloodPressure: '120/80',
    heartRate: '72 bpm',
    weight: '70 kg',
    height: '175 cm',
    bmi: '22.9'
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, John!</h1>
            <p>Here's your health overview</p>
          </div>
          <Button onClick={() => navigate('/appointment')}>
            Book New Appointment
          </Button>
        </div>

        <div className="dashboard-stats">
          <Card hover>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <h3>{upcomingAppointments.length}</h3>
                <p>Upcoming Appointments</p>
              </div>
            </div>
          </Card>
          <Card hover>
            <div className="stat-card">
              <div className="stat-icon">📋</div>
              <div className="stat-info">
                <h3>{medicalHistory.length}</h3>
                <p>Medical Records</p>
              </div>
            </div>
          </Card>
          <Card hover>
            <div className="stat-card">
              <div className="stat-icon">💊</div>
              <div className="stat-info">
                <h3>{prescriptions.length}</h3>
                <p>Active Prescriptions</p>
              </div>
            </div>
          </Card>
          <Card hover>
            <div className="stat-card">
              <div className="stat-icon">❤️</div>
              <div className="stat-info">
                <h3>Excellent</h3>
                <p>Health Status</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            Medical History
          </button>
          <button
            className={`tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}`}
            onClick={() => setActiveTab('prescriptions')}
          >
            Prescriptions
          </button>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="overview-section">
                <Card>
                  <h3>Upcoming Appointments</h3>
                  <div className="appointments-list">
                    {upcomingAppointments.map(apt => (
                      <div key={apt.id} className="appointment-item">
                        <div className="appointment-info">
                          <h4>{apt.doctor}</h4>
                          <p className="specialty">{apt.specialty}</p>
                          <p className="date-time">📅 {apt.date} at {apt.time}</p>
                          <span className={`badge ${apt.status}`}>{apt.type}</span>
                        </div>
                        <div className="appointment-actions">
                          <Button size="small" variant="primary">Join</Button>
                          <Button size="small" variant="outline">Reschedule</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card>
                  <h3>Recent Medical History</h3>
                  <div className="history-list">
                    {medicalHistory.slice(0, 2).map(record => (
                      <div key={record.id} className="history-item">
                        <div className="history-date">{record.date}</div>
                        <div className="history-details">
                          <h4>{record.doctor}</h4>
                          <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                          <p><strong>Prescription:</strong> {record.prescription}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="sidebar-section">
                <Card>
                  <h3>Health Metrics</h3>
                  <div className="metrics-grid">
                    <div className="metric-item">
                      <span className="metric-label">Blood Pressure</span>
                      <span className="metric-value">{healthMetrics.bloodPressure}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Heart Rate</span>
                      <span className="metric-value">{healthMetrics.heartRate}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Weight</span>
                      <span className="metric-value">{healthMetrics.weight}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">BMI</span>
                      <span className="metric-value">{healthMetrics.bmi}</span>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h3>Quick Actions</h3>
                  <div className="quick-actions">
                    <Button fullWidth variant="outline" onClick={() => navigate('/doctors')}>
                      Find a Doctor
                    </Button>
                    <Button fullWidth variant="outline" onClick={() => navigate('/consultation')}>
                      Start Consultation
                    </Button>
                    <Button fullWidth variant="outline">
                      Upload Reports
                    </Button>
                    <Button fullWidth variant="outline">
                      Order Medicines
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <Card>
              <h3>All Appointments</h3>
              <div className="appointments-table">
                <table>
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingAppointments.map(apt => (
                      <tr key={apt.id}>
                        <td>
                          <div>
                            <strong>{apt.doctor}</strong>
                            <br />
                            <small>{apt.specialty}</small>
                          </div>
                        </td>
                        <td>{apt.date}</td>
                        <td>{apt.time}</td>
                        <td>{apt.type}</td>
                        <td><span className={`badge ${apt.status}`}>{apt.status}</span></td>
                        <td>
                          <Button size="small" variant="primary">View</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab === 'history' && (
            <Card>
              <h3>Medical History</h3>
              <div className="history-list-full">
                {medicalHistory.map(record => (
                  <div key={record.id} className="history-card">
                    <div className="history-header">
                      <h4>{record.doctor}</h4>
                      <span className="history-date">{record.date}</span>
                    </div>
                    <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                    <p><strong>Prescription:</strong> {record.prescription}</p>
                    <Button size="small" variant="outline">View Full Report</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'prescriptions' && (
            <Card>
              <h3>Active Prescriptions</h3>
              <div className="prescriptions-grid">
                {prescriptions.map(rx => (
                  <div key={rx.id} className="prescription-card">
                    <h4>{rx.medicine}</h4>
                    <p><strong>Dosage:</strong> {rx.dosage}</p>
                    <p><strong>Duration:</strong> {rx.duration}</p>
                    <p><strong>Prescribed by:</strong> {rx.prescribedBy}</p>
                    <p><strong>Date:</strong> {rx.date}</p>
                    <Button size="small" variant="primary" fullWidth>
                      Order Refill
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard

