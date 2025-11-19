import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Consultation.css'

const Consultation = () => {
  const navigate = useNavigate()
  const [isCallActive, setIsCallActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [message, setMessage] = useState('')
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: 'Dr. Sarah Johnson',
      text: 'Hello! How can I help you today?',
      time: '10:00 AM',
      isDoctor: true
    }
  ])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (message.trim()) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          sender: 'You',
          text: message,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          isDoctor: false
        }
      ])
      setMessage('')
    }
  }

  const handleStartCall = () => {
    setIsCallActive(true)
  }

  const handleEndCall = () => {
    setIsCallActive(false)
    navigate('/dashboard')
  }

  return (
    <div className="consultation-page">
      <div className="container-full">
        <div className="consultation-layout">
          {/* Video Section */}
          <div className="video-section">
            <Card className="video-card">
              {!isCallActive ? (
                <div className="pre-call">
                  <div className="doctor-preview">
                    <div className="doctor-avatar-large">👩‍⚕️</div>
                    <h2>Dr. Sarah Johnson</h2>
                    <p className="doctor-specialty">Cardiologist</p>
                    <p className="consultation-fee">Consultation Fee: $150</p>
                  </div>
                  <div className="pre-call-info">
                    <h3>Ready to start your consultation?</h3>
                    <ul className="pre-call-checklist">
                      <li>✓ Camera and microphone are ready</li>
                      <li>✓ Stable internet connection</li>
                      <li>✓ Private and quiet space</li>
                    </ul>
                    <Button size="large" onClick={handleStartCall}>
                      Start Video Call
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="active-call">
                  <div className="video-container">
                    <div className="main-video">
                      <div className="video-placeholder doctor-video">
                        <div className="video-avatar">👩‍⚕️</div>
                        <div className="video-label">Dr. Sarah Johnson</div>
                      </div>
                    </div>
                    <div className="self-video">
                      <div className="video-placeholder">
                        <div className="video-avatar-small">👤</div>
                        <div className="video-label-small">You</div>
                      </div>
                    </div>
                  </div>

                  <div className="call-controls">
                    <button 
                      className={`control-btn ${isMuted ? 'active' : ''}`}
                      onClick={() => setIsMuted(!isMuted)}
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? '🔇' : '🎤'}
                    </button>
                    <button 
                      className={`control-btn ${isVideoOff ? 'active' : ''}`}
                      onClick={() => setIsVideoOff(!isVideoOff)}
                      title={isVideoOff ? 'Turn On Video' : 'Turn Off Video'}
                    >
                      {isVideoOff ? '📹' : '📷'}
                    </button>
                    <button className="control-btn">
                      💬
                    </button>
                    <button className="control-btn">
                      📄
                    </button>
                    <button 
                      className="control-btn end-call"
                      onClick={handleEndCall}
                      title="End Call"
                    >
                      📞
                    </button>
                  </div>

                  <div className="call-timer">
                    <span className="timer-dot"></span>
                    <span>15:32</span>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="consultation-sidebar">
            {/* Chat */}
            <Card className="chat-card">
              <div className="chat-header">
                <h3>💬 Chat</h3>
              </div>
              <div className="chat-messages">
                {chatMessages.map(msg => (
                  <div 
                    key={msg.id} 
                    className={`chat-message ${msg.isDoctor ? 'doctor-message' : 'user-message'}`}
                  >
                    <div className="message-sender">{msg.sender}</div>
                    <div className="message-text">{msg.text}</div>
                    <div className="message-time">{msg.time}</div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} className="chat-input-form">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="chat-input"
                />
                <button type="submit" className="send-btn">
                  Send
                </button>
              </form>
            </Card>

            {/* Doctor Info */}
            <Card>
              <div className="doctor-info-sidebar">
                <h3>Doctor Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Specialty:</span>
                    <span className="info-value">Cardiologist</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Experience:</span>
                    <span className="info-value">15 years</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Rating:</span>
                    <span className="info-value">⭐ 4.9</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Upload Reports */}
            <Card>
              <div className="upload-section">
                <h3>📎 Share Documents</h3>
                <p>Upload medical reports, lab results, or prescriptions</p>
                <Button variant="outline" fullWidth>
                  Upload File
                </Button>
              </div>
            </Card>

            {/* Emergency */}
            <Card>
              <div className="emergency-card-consultation">
                <h4>🚨 Emergency?</h4>
                <p>If this is urgent, end the call and contact emergency services</p>
                <Button variant="primary" fullWidth size="small">
                  Call 911
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Consultation

