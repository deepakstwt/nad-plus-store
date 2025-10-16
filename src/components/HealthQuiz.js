import React, { useState } from 'react';
import './HealthQuiz.css';

const HealthQuiz = ({ onComplete, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What's your primary health goal?",
      options: [
        { id: 'energy', text: 'Boost daily energy levels', icon: '⚡' },
        { id: 'aging', text: 'Support healthy aging', icon: '🕰️' },
        { id: 'focus', text: 'Improve mental focus', icon: '🧠' },
        { id: 'recovery', text: 'Enhance workout recovery', icon: '💪' },
        { id: 'sleep', text: 'Better sleep quality', icon: '😴' }
      ]
    },
    {
      id: 2,
      question: "How would you describe your current energy levels?",
      options: [
        { id: 'low', text: 'Often feel tired and sluggish', icon: '😴' },
        { id: 'moderate', text: 'Energy dips throughout the day', icon: '😐' },
        { id: 'good', text: 'Generally good with some dips', icon: '😊' },
        { id: 'high', text: 'Consistently high energy', icon: '🚀' }
      ]
    },
    {
      id: 3,
      question: "What's your age range?",
      options: [
        { id: '18-25', text: '18-25 years', icon: '🎓' },
        { id: '26-35', text: '26-35 years', icon: '💼' },
        { id: '36-45', text: '36-45 years', icon: '🏠' },
        { id: '46-55', text: '46-55 years', icon: '👨‍👩‍👧‍👦' },
        { id: '55+', text: '55+ years', icon: '🌟' }
      ]
    },
    {
      id: 4,
      question: "How often do you exercise?",
      options: [
        { id: 'never', text: 'Rarely or never', icon: '🛋️' },
        { id: 'light', text: '1-2 times per week', icon: '🚶‍♂️' },
        { id: 'moderate', text: '3-4 times per week', icon: '🏃‍♂️' },
        { id: 'intense', text: '5+ times per week', icon: '🏋️‍♂️' }
      ]
    },
    {
      id: 5,
      question: "What's your biggest health challenge?",
      options: [
        { id: 'stress', text: 'High stress levels', icon: '😰' },
        { id: 'diet', text: 'Poor nutrition habits', icon: '🍔' },
        { id: 'sleep', text: 'Inconsistent sleep', icon: '🌙' },
        { id: 'inflammation', text: 'Chronic inflammation', icon: '🔥' },
        { id: 'none', text: 'No major challenges', icon: '✅' }
      ]
    }
  ];

  const handleAnswer = (questionId, answerId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }));
    
    setIsAnimating(true);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setShowResults(true);
      }
      setIsAnimating(false);
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestion(prev => prev - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const getRecommendation = () => {
    const energyGoal = answers[1];
    const energyLevel = answers[2];
    const age = answers[3];
    const exercise = answers[4];
    const challenge = answers[5];

    let recommendation = {
      product: 'NAD+ Pro 1,000mg',
      reason: 'Our most comprehensive formula',
      benefits: ['Maximum energy support', 'Enhanced cellular repair', 'Optimal aging support'],
      dosage: '1 capsule daily',
      price: '$99.99'
    };

    // Personalized recommendations based on answers
    if (energyLevel === 'low' && age === '55+') {
      recommendation = {
        product: 'NAD+ Pro 1,000mg',
        reason: 'Perfect for boosting energy in mature adults',
        benefits: ['Sustained energy throughout the day', 'Supports cellular health', 'Promotes healthy aging'],
        dosage: '1 capsule daily with breakfast',
        price: '$99.99'
      };
    } else if (exercise === 'intense' && challenge === 'recovery') {
      recommendation = {
        product: 'NAD+ Pro 1,000mg',
        reason: 'Ideal for active individuals and athletes',
        benefits: ['Faster workout recovery', 'Enhanced muscle repair', 'Improved performance'],
        dosage: '1 capsule daily, preferably post-workout',
        price: '$99.99'
      };
    } else if (energyGoal === 'focus' && challenge === 'stress') {
      recommendation = {
        product: 'NAD+ Pro 1,000mg',
        reason: 'Great for mental clarity and stress management',
        benefits: ['Sharpened focus and concentration', 'Reduced stress response', 'Better cognitive function'],
        dosage: '1 capsule daily with morning routine',
        price: '$99.99'
      };
    } else if (age === '18-25' && energyLevel === 'high') {
      recommendation = {
        product: 'NAD+ 300mg',
        reason: 'Perfect starter formula for young adults',
        benefits: ['Maintains youthful energy', 'Supports cellular health', 'Preventive aging support'],
        dosage: '1 capsule daily',
        price: '$49.99'
      };
    }

    return recommendation;
  };

  const handleStartOver = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleGetRecommendation = () => {
    const recommendation = getRecommendation();
    onComplete(recommendation);
  };

  if (showResults) {
    const recommendation = getRecommendation();
    return (
      <div className="quiz-container">
        <div className="quiz-header">
          <h2>🎉 Your Personalized Recommendation</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="quiz-results">
          <div className="recommendation-card">
            <div className="product-image">
              <div className="product-placeholder">💊</div>
            </div>
            <div className="recommendation-content">
              <h3>{recommendation.product}</h3>
              <p className="reason">{recommendation.reason}</p>
              
              <div className="benefits">
                <h4>Key Benefits:</h4>
                <ul>
                  {recommendation.benefits.map((benefit, index) => (
                    <li key={index}>✓ {benefit}</li>
                  ))}
                </ul>
              </div>
              
              <div className="dosage-info">
                <strong>Recommended Dosage:</strong> {recommendation.dosage}
              </div>
              
              <div className="price-section">
                <span className="price">{recommendation.price}</span>
                <button className="btn-primary" onClick={handleGetRecommendation}>
                  Get My Recommendation
                </button>
              </div>
            </div>
          </div>
          
          <div className="quiz-actions">
            <button className="btn-secondary" onClick={handleStartOver}>
              Take Quiz Again
            </button>
            <button className="btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Health Assessment Quiz</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="quiz-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="progress-text">
          Question {currentQuestion + 1} of {questions.length}
        </span>
      </div>

      <div className={`quiz-content ${isAnimating ? 'animating' : ''}`}>
        <div className="question-section">
          <h3 className="question">{currentQ.question}</h3>
          <div className="options-grid">
            {currentQ.options.map((option) => (
              <button
                key={option.id}
                className={`option-btn ${answers[currentQ.id] === option.id ? 'selected' : ''}`}
                onClick={() => handleAnswer(currentQ.id, option.id)}
              >
                <span className="option-icon">{option.icon}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-navigation">
          {currentQuestion > 0 && (
            <button className="btn-secondary" onClick={handlePrevious}>
              ← Previous
            </button>
          )}
          <div className="quiz-tips">
            <p>💡 This helps us recommend the perfect NAD+ formula for you!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthQuiz;
