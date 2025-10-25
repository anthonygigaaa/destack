import { useState } from 'react'
import { useRouter } from 'next/router'

const testData = {
  sections: [
    {
      id: 'learning',
      title: 'SECTION 1 – LEARNING MINDSET',
      questions: [
        {
          id: 'l1',
          text: 'You hear about a new mobile app everyone is using.',
          options: [
            { text: 'Wait till everyone confirms it's useful.', score: 1 },
            { text: 'Read reviews first — I don't want to waste time.', score: 3 },
            { text: 'Install it and learn by doing, even if I fail once.', score: 5 }
          ]
        },
        {
          id: 'l2',
          text: 'You don't understand something in class.',
          options: [
            { text: 'Keep quiet — others may already know.', score: 1 },
            { text: 'Re-watch the lesson alone later.', score: 3 },
            { text: 'Ask directly or search online till I understand.', score: 5 }
          ]
        },
        {
          id: 'l3',
          text: 'When your phone gives an error you never saw before …',
          options: [
            { text: 'Wait for someone to fix — I don't want to make it worse.', score: 1 },
            { text: 'Restart the phone and forget it.', score: 3 },
            { text: 'Try 2–3 ways myself to see what works.', score: 5 }
          ]
        },
        {
          id: 'l4',
          text: 'Digital marketing, to you, means …',
          options: [
            { text: 'A fast way to make money online.', score: 1 },
            { text: 'A skill anyone can learn with patience.', score: 5 },
            { text: 'Something only creative or tech people can do.', score: 3 }
          ]
        },
        {
          id: 'l5',
          text: 'You start something new and find it confusing.',
          options: [
            { text: 'Stop and wait till someone teaches again.', score: 1 },
            { text: 'Try small parts daily even if I don't get full result.', score: 5 },
            { text: 'Watch random YouTube videos and hope it becomes clear.', score: 3 }
          ]
        }
      ]
    },
    {
      id: 'communication',
      title: 'SECTION 2 – COMMUNICATION MINDSET',
      questions: [
        {
          id: 'c1',
          text: 'You must message a teacher/client.',
          options: [
            { text: 'Type a short "Ok Sir" — simple and safe.', score: 3 },
            { text: 'Write politely and add a friendly emoji.', score: 5 },
            { text: 'Overthink wording for 10 mins, then delete.', score: 1 }
          ]
        },
        {
          id: 'c2',
          text: 'Your friend asks "What is digital marketing?"',
          options: [
            { text: 'Explain in your own simple words with examples.', score: 5 },
            { text: 'Just say "It's about online ads, you won't get it."', score: 1 },
            { text: 'Forward a Google link or video — easier.', score: 3 }
          ]
        },
        {
          id: 'c3',
          text: 'You're asked to make a 30-sec intro video.',
          options: [
            { text: 'Feel shy but still try once.', score: 5 },
            { text: 'Wait until someone helps with script and lighting.', score: 3 },
            { text: 'Postpone — I'll do later when I'm ready.', score: 1 }
          ]
        },
        {
          id: 'c4',
          text: 'Your English is not strong.',
          options: [
            { text: 'Avoid writing — fear of grammar mistakes.', score: 1 },
            { text: 'Mix Malayalam + English — main point matters.', score: 5 },
            { text: 'Use only Malayalam, even in job tasks.', score: 3 }
          ]
        },
        {
          id: 'c5',
          text: 'In a group discussion someone corrects you.',
          options: [
            { text: 'Stay silent and feel small.', score: 1 },
            { text: 'Listen calmly and share your view after.', score: 5 },
            { text: 'Argue to prove your point immediately.', score: 3 }
          ]
        }
      ]
    },
    {
      id: 'thinking',
      title: 'SECTION 3 – THINKING MINDSET',
      questions: [
        {
          id: 't1',
          text: 'Two reels: one got 1 lakh views, other 100. You think …',
          options: [
            { text: 'Algorithm decides everything, not me.', score: 1 },
            { text: 'Must be some difference — I'll find why.', score: 5 },
            { text: 'It's luck — maybe time of upload only.', score: 3 }
          ]
        },
        {
          id: 't2',
          text: 'Your phone storage is full.',
          options: [
            { text: 'Delete all photos — quick fix.', score: 1 },
            { text: 'Check which apps take space and clear properly.', score: 5 },
            { text: 'Ignore it — I'll buy new memory card later.', score: 3 }
          ]
        },
        {
          id: 't3',
          text: 'Someone says "Digital marketing = just posting."',
          options: [
            { text: 'Agree — content is the main thing.', score: 1 },
            { text: 'Smile — I'll explain after learning deeper.', score: 3 },
            { text: 'Correct them — it's planning, data, and testing too.', score: 5 }
          ]
        },
        {
          id: 't4',
          text: 'You have ₹500 to spend on learning.',
          options: [
            { text: 'Compare 2–3 options with reviews, then decide.', score: 5 },
            { text: 'Pick any course with nice ad — it's all same.', score: 1 },
            { text: 'Ask a friend — they know better.', score: 3 }
          ]
        },
        {
          id: 't5',
          text: 'A trainer shows 3 ad samples. You …',
          options: [
            { text: 'Choose the one that looks most colorful.', score: 1 },
            { text: 'Think why people reacted differently to each.', score: 5 },
            { text: 'Focus on which brand name I already know.', score: 3 }
          ]
        }
      ]
    },
    {
      id: 'creative',
      title: 'SECTION 4 – CREATIVE MINDSET',
      questions: [
        {
          id: 'cr1',
          text: 'You see a local shop banner.',
          options: [
            { text: 'Scroll past — it's their business, not mine.', score: 1 },
            { text: 'Think what small change can attract more buyers.', score: 5 },
            { text: 'Laugh — "this design is funny."', score: 3 }
          ]
        },
        {
          id: 'cr2',
          text: 'You must make a post for a dull product.',
          options: [
            { text: 'Copy another page's caption — no need to waste time.', score: 3 },
            { text: 'Try to make it fun or emotional in your own way.', score: 5 },
            { text: 'Wait till trainer gives idea — I can't decide.', score: 1 }
          ]
        },
        {
          id: 'cr3',
          text: 'In free time, you usually …',
          options: [
            { text: 'Scroll reels randomly for hours.', score: 1 },
            { text: 'Watch ads/reels to learn why some go viral.', score: 5 },
            { text: 'Watch movies or sleep — it relaxes me.', score: 3 }
          ]
        },
        {
          id: 'cr4',
          text: 'Someone gives feedback on your work. You …',
          options: [
            { text: 'Feel bad and delete the work — I hate criticism.', score: 1 },
            { text: 'Improve and re-upload with changes.', score: 5 },
            { text: 'Ignore — opinions don't matter.', score: 3 }
          ]
        },
        {
          id: 'cr5',
          text: 'Creativity, for you, means …',
          options: [
            { text: 'Trying new ways even if they fail.', score: 5 },
            { text: 'Drawing or art only.', score: 3 },
            { text: 'Doing something nobody understands.', score: 1 }
          ]
        }
      ]
    }
  ]
}

export default function Home() {
  const router = useRouter()
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState('')

  const handleOptionChange = (questionId, optionIndex, score) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { optionIndex, score }
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Validate user info
    if (!userName.trim()) {
      setError('Please enter your name')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (!userEmail.trim()) {
      setError('Please enter your email')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Check if all questions are answered
    const totalQuestions = testData.sections.reduce((sum, section) => sum + section.questions.length, 0)
    const answeredQuestions = Object.keys(answers).length

    if (answeredQuestions < totalQuestions) {
      setError(`Please answer all questions. You have answered ${answeredQuestions} out of ${totalQuestions} questions.`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Calculate scores
    const scores = {
      learning: 0,
      communication: 0,
      thinking: 0,
      creative: 0
    }

    testData.sections.forEach(section => {
      section.questions.forEach(question => {
        if (answers[question.id]) {
          scores[section.id] += answers[question.id].score
        }
      })
    })

    // Store data and navigate to results
    const resultData = {
      userName,
      userEmail,
      scores,
      date: new Date().toISOString()
    }

    localStorage.setItem('testResults', JSON.stringify(resultData))
    router.push('/results')
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Dexta Digital Readiness Test</h1>
        <p>Beginner • Psychometric Assessment</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="user-info">
          <div className="input-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="input-group">
            <label>Email Address *</label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
        </div>

        {testData.sections.map((section, sectionIndex) => (
          <div key={section.id} className="section">
            <h2 className="section-title">{section.title}</h2>
            {section.questions.map((question, qIndex) => (
              <div key={question.id} className="question">
                <div className="question-text">
                  {sectionIndex * 5 + qIndex + 1}. {question.text}
                </div>
                <div className="options">
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`option ${answers[question.id]?.optionIndex === optionIndex ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={optionIndex}
                        checked={answers[question.id]?.optionIndex === optionIndex}
                        onChange={() => handleOptionChange(question.id, optionIndex, option.score)}
                      />
                      <span>{option.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}

        <button type="submit" className="submit-btn">
          Submit Test & Get Results
        </button>
      </form>
    </div>
  )
}
