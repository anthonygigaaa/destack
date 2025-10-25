import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

const getScholarshipTier = (totalScore) => {
  if (totalScore >= 85) {
    return {
      name: 'Diamond Tier',
      scholarship: 65000,
      color: '#b9f2ff',
      emoji: '💎'
    }
  } else if (totalScore >= 70) {
    return {
      name: 'Platinum Tier',
      scholarship: 50000,
      color: '#e5e4e2',
      emoji: '🏆'
    }
  } else if (totalScore >= 55) {
    return {
      name: 'Gold Tier',
      scholarship: 35000,
      color: '#ffd700',
      emoji: '🥇'
    }
  } else if (totalScore >= 40) {
    return {
      name: 'Silver Tier',
      scholarship: 20000,
      color: '#c0c0c0',
      emoji: '🥈'
    }
  } else {
    return {
      name: 'Bronze Tier',
      scholarship: 10000,
      color: '#cd7f32',
      emoji: '🥉'
    }
  }
}

const getInsights = (scores) => {
  const categories = [
    { name: 'Learning', key: 'learning', score: scores.learning },
    { name: 'Communication', key: 'communication', score: scores.communication },
    { name: 'Thinking', key: 'thinking', score: scores.thinking },
    { name: 'Creative', key: 'creative', score: scores.creative }
  ]

  const sorted = [...categories].sort((a, b) => b.score - a.score)

  const insights = {
    learning: {
      high: 'You have a growth mindset and embrace challenges as learning opportunities.',
      low: 'Focus on building curiosity and trying new things without fear of failure.'
    },
    communication: {
      high: 'You express yourself clearly and are comfortable engaging with others.',
      low: 'Practice writing and speaking in small steps to build confidence.'
    },
    thinking: {
      high: 'You analyze situations critically and make data-driven decisions.',
      low: 'Start questioning "why" behind results and compare options before deciding.'
    },
    creative: {
      high: 'You think outside the box and are open to experimentation.',
      low: 'Observe successful content and try to understand what makes it work.'
    }
  }

  return {
    strengths: [
      { category: sorted[0].name, insight: insights[sorted[0].key].high },
      { category: sorted[1].name, insight: insights[sorted[1].key].high }
    ],
    growth: [
      { category: sorted[3].name, insight: insights[sorted[3].key].low },
      { category: sorted[2].name, insight: insights[sorted[2].key].low }
    ]
  }
}

const getRecommendations = (scores) => {
  const recommendations = []

  if (scores.learning >= 20) {
    recommendations.push('Join main track immediately; you adapt fast.')
  } else {
    recommendations.push('Start with foundational modules to build confidence.')
  }

  if (scores.communication < 15) {
    recommendations.push('Add Communication Lab (voice-note + WhatsApp writing practice).')
  } else {
    recommendations.push('You\'re ready for client-facing projects.')
  }

  if (scores.thinking < 15) {
    recommendations.push('Start with "Metrics Made Easy" mini-module.')
  } else {
    recommendations.push('You\'re ready for analytics and strategy work.')
  }

  if (scores.creative >= 20) {
    recommendations.push('Prioritize Content/Reels projects in first month.')
  } else {
    recommendations.push('Take inspiration from successful campaigns to develop creative thinking.')
  }

  return recommendations
}

export default function Results() {
  const router = useRouter()
  const [resultData, setResultData] = useState(null)
  const [testId, setTestId] = useState('')

  useEffect(() => {
    const data = localStorage.getItem('testResults')
    if (!data) {
      router.push('/')
      return
    }

    const parsed = JSON.parse(data)
    setResultData(parsed)

    // Generate test ID
    const id = 'DXT-' + Date.now().toString(36).toUpperCase()
    setTestId(id)
  }, [router])

  if (!resultData) {
    return <div className="container">Loading...</div>
  }

  const totalScore = Object.values(resultData.scores).reduce((sum, score) => sum + score, 0)
  const tier = getScholarshipTier(totalScore)
  const insights = getInsights(resultData.scores)
  const recommendations = getRecommendations(resultData.scores)

  const courseFee = 68000
  const amountToPay = courseFee - tier.scholarship
  const emiMonths = amountToPay <= 10000 ? 2 : amountToPay <= 30000 ? 3 : 6
  const emiAmount = Math.ceil(amountToPay / emiMonths)

  const expiryDate = new Date()
  expiryDate.setDate(expiryDate.getDate() + 7)

  const handleDownloadPDF = () => {
    window.print()
  }

  const handleReserve = () => {
    alert('Redirecting to payment page... (Feature to be implemented)')
  }

  const handleParentCall = () => {
    alert('Scheduling parent call... (Feature to be implemented)')
  }

  return (
    <div className="results-container">
      <div className="container">
        <div className="results-header">
          <h1>Dexta Digital Readiness Report</h1>
          <p><strong>Name:</strong> {resultData.userName}</p>
          <p><strong>Email:</strong> {resultData.userEmail}</p>
          <p className="test-id"><strong>Test ID:</strong> {testId}</p>
          <p><strong>Date:</strong> {new Date(resultData.date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}</p>
        </div>

        <h2 style={{ marginBottom: '20px', color: '#333' }}>Mindset Scores (out of 25)</h2>
        <div className="scores-grid">
          <div className="score-card">
            <div className="score-label">Learning Mindset</div>
            <div className="score-value">{resultData.scores.learning}/25</div>
          </div>
          <div className="score-card">
            <div className="score-label">Communication Mindset</div>
            <div className="score-value">{resultData.scores.communication}/25</div>
          </div>
          <div className="score-card">
            <div className="score-label">Thinking Mindset</div>
            <div className="score-value">{resultData.scores.thinking}/25</div>
          </div>
          <div className="score-card">
            <div className="score-label">Creative Mindset</div>
            <div className="score-value">{resultData.scores.creative}/25</div>
          </div>
        </div>

        <div className="score-card" style={{ marginBottom: '30px', background: '#f0f3ff' }}>
          <div className="score-label">Total Score</div>
          <div className="score-value" style={{ fontSize: '3rem' }}>{totalScore}/100</div>
        </div>

        <div className="insights-section" style={{ background: '#e8f5e9' }}>
          <h3>Your Strengths</h3>
          {insights.strengths.map((item, index) => (
            <div key={index} className="insight-item" style={{ borderLeftColor: '#4caf50' }}>
              <div className="insight-title">{item.category} Mindset</div>
              <div>{item.insight}</div>
            </div>
          ))}
        </div>

        <div className="insights-section" style={{ background: '#fff3e0' }}>
          <h3>Growth Areas</h3>
          {insights.growth.map((item, index) => (
            <div key={index} className="insight-item" style={{ borderLeftColor: '#ff9800' }}>
              <div className="insight-title">{item.category} Mindset</div>
              <div>{item.insight}</div>
            </div>
          ))}
        </div>

        <div className="recommendations">
          <h3>Personalized Recommendations</h3>
          <ul>
            {recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="scholarship-section">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{tier.emoji}</div>
            <div className="scholarship-tier">{tier.name}</div>
            <p style={{ fontSize: '1.1rem', opacity: 0.95 }}>
              Congratulations! You've earned a scholarship based on your performance.
            </p>
          </div>

          <div className="scholarship-details">
            <div className="detail-card">
              <div className="detail-label">Scholarship Amount</div>
              <div className="detail-value">₹{tier.scholarship.toLocaleString('en-IN')}</div>
            </div>
            <div className="detail-card">
              <div className="detail-label">Course Fee</div>
              <div className="detail-value">₹{courseFee.toLocaleString('en-IN')}</div>
            </div>
            <div className="detail-card">
              <div className="detail-label">Amount to Pay</div>
              <div className="detail-value">₹{amountToPay.toLocaleString('en-IN')}</div>
            </div>
            <div className="detail-card">
              <div className="detail-label">EMI Plan Available</div>
              <div className="detail-value">₹{emiAmount.toLocaleString('en-IN')} × {emiMonths} months</div>
            </div>
          </div>

          <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.95rem' }}>
              <strong>Offer Valid Till:</strong> {expiryDate.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>

        <div className="action-buttons">
          <button onClick={handleReserve} className="action-btn primary">
            Reserve Your Seat
          </button>
          <button onClick={handleParentCall} className="action-btn">
            Schedule Parent Call
          </button>
          <button onClick={handleDownloadPDF} className="action-btn">
            Download Report PDF
          </button>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button
            onClick={() => router.push('/')}
            className="action-btn"
            style={{ maxWidth: '300px', margin: '0 auto' }}
          >
            Take Test Again
          </button>
        </div>
      </div>
    </div>
  )
}
