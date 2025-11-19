import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './VoiceAssistant.css'

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [recognition, setRecognition] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = 'en-US'

      recognitionInstance.onstart = () => {
        setIsListening(true)
      }

      recognitionInstance.onresult = (event) => {
        const current = event.resultIndex
        const transcriptText = event.results[current][0].transcript
        setTranscript(transcriptText)
        
        if (event.results[current].isFinal) {
          handleVoiceCommand(transcriptText.toLowerCase())
        }
      }

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }

      recognitionInstance.onend = () => {
        setIsListening(false)
      }

      setRecognition(recognitionInstance)
    }
  }, [])

  const handleVoiceCommand = (command) => {
    // Navigation commands
    if (command.includes('home') || command.includes('homepage')) {
      speak('Going to home page')
      navigate('/')
    } else if (command.includes('doctor') && (command.includes('page') || command.includes('find'))) {
      speak('Opening doctors page')
      navigate('/doctors')
    } else if (command.includes('service')) {
      speak('Opening services page')
      navigate('/services')
    } else if (command.includes('appointment') || command.includes('book')) {
      speak('Opening appointment booking')
      navigate('/appointment')
    } else if (command.includes('dashboard')) {
      speak('Opening your dashboard')
      navigate('/dashboard')
    } else if (command.includes('about')) {
      speak('Opening about us page')
      navigate('/about')
    } else if (command.includes('blog')) {
      speak('Opening blog page')
      navigate('/blog')
    } else if (command.includes('emergency') || command.includes('help')) {
      speak('Calling emergency services')
      alert('Emergency: Please call 911 or your local emergency number')
    } else {
      speak('Sorry, I did not understand that command')
    }
    
    setTranscript('')
  }

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1
      utterance.pitch = 1
      window.speechSynthesis.speak(utterance)
    }
  }

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop()
    } else {
      recognition?.start()
    }
  }

  return (
    <div className="voice-assistant">
      <button 
        className={`voice-btn ${isListening ? 'listening' : ''}`}
        onClick={toggleListening}
        title="Voice Assistant"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
        </svg>
        {isListening && <span className="pulse"></span>}
      </button>
      
      {transcript && (
        <div className="voice-transcript">
          <p>{transcript}</p>
        </div>
      )}
    </div>
  )
}

export default VoiceAssistant

