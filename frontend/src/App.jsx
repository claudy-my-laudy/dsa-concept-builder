import { useState, useEffect } from 'react';
import { conceptCards, topics } from './data/concepts';
import './App.css';

function App() {
  const [mode, setMode] = useState('home'); // home, study, quiz
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  // Filter cards by topic
  const filteredCards = selectedTopic === 'All' 
    ? conceptCards 
    : conceptCards.filter(card => card.topic === selectedTopic);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dsa-concept-progress');
    if (saved) {
      const data = JSON.parse(saved);
      setCorrect(data.correct || 0);
      setTotal(data.total || 0);
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('dsa-concept-progress', JSON.stringify({ correct, total }));
  }, [correct, total]);

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const currentCard = filteredCards[currentIndex];

  // Quiz mode logic
  const quizQuestions = filteredCards.slice(0, 10).map(card => ({
    question: card.question,
    answer: card.answer,
    options: shuffleOptions([
      card.answer,
      ...getRandomOptions(card.topic)
    ])
  }));

  function shuffleOptions(options) {
    return options.sort(() => Math.random() - 0.5).slice(0, 4);
  }

  function getRandomOptions(topic) {
    const otherCards = conceptCards.filter(c => c.topic === topic && c.answer !== currentCard?.answer);
    return otherCards.slice(0, 3).map(c => c.answer);
  }

  const handleQuizAnswer = (answer) => {
    setSelectedAnswer(answer);
    setTotal(prev => prev + 1);
    if (answer === quizQuestions[quizIndex].answer) {
      setCorrect(prev => prev + 1);
    }
    setTimeout(() => {
      setSelectedAnswer(null);
      setQuizIndex(prev => (prev + 1) % quizQuestions.length);
    }, 1500);
  };

  // Home Screen
  if (mode === 'home') {
    return (
      <div className="home">
        <h1>🧠 DSA Concept Builder</h1>
        <p className="subtitle">Master DSA one concept at a time</p>
        
        <div className="stats">
          <div className="stat">
            <span className="stat-number">{total}</span>
            <span className="stat-label">Questions Answered</span>
          </div>
          <div className="stat">
            <span className="stat-number">{total > 0 ? Math.round((correct/total)*100) : 0}%</span>
            <span className="stat-label">Accuracy</span>
          </div>
        </div>

        <div className="action-cards">
          <div className="action-card" onClick={() => setMode('study')}>
            <span className="icon">📚</span>
            <h3>Flashcards</h3>
            <p>Study concepts with spaced repetition</p>
          </div>
          <div className="action-card" onClick={() => setMode('quiz')}>
            <span className="icon">🎯</span>
            <h3>Quick Quiz</h3>
            <p>Test your knowledge</p>
          </div>
        </div>

        <div className="topic-selector">
          <label>Filter by Topic:</label>
          <select value={selectedTopic} onChange={(e) => setSelectedTopic(e.target.value)}>
            {topics.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
    );
  }

  // Study Mode (Flashcards)
  if (mode === 'study') {
    if (filteredCards.length === 0) {
      return (
        <div className="empty">
          <h2>No cards in this topic</h2>
          <button onClick={() => setSelectedTopic('All')}>Back to All</button>
        </div>
      );
    }

    return (
      <div className="study">
        <div className="study-header">
          <button className="back-btn" onClick={() => setMode('home')}>← Back</button>
          <span className="topic-tag">{currentCard?.topic}</span>
          <span className="progress">{currentIndex + 1} / {filteredCards.length}</span>
        </div>

        <div className={`flashcard ${showAnswer ? 'flipped' : ''}`} onClick={() => setShowAnswer(!showAnswer)}>
          <div className="card-content">
            {!showAnswer ? (
              <>
                <div className="question-mark">?</div>
                <p className="question">{currentCard?.question}</p>
                <p className="hint">Click to reveal answer</p>
              </>
            ) : (
              <>
                <p className="answer">{currentCard?.answer}</p>
                <div className="tags">
                  {currentCard?.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="controls">
          <button onClick={handlePrev}>← Previous</button>
          <button className="next" onClick={handleNext}>Next →</button>
        </div>
      </div>
    );
  }

  // Quiz Mode
  if (mode === 'quiz') {
    if (quizQuestions.length === 0) {
      return (
        <div className="empty">
          <h2>No questions available</h2>
          <button onClick={() => setSelectedTopic('All')}>Select a topic first</button>
        </div>
      );
    }

    const currentQ = quizQuestions[quizIndex];

    return (
      <div className="quiz">
        <div className="quiz-header">
          <button className="back-btn" onClick={() => setMode('home')}>← Back</button>
          <span className="quiz-progress">Question {quizIndex + 1} of {quizQuestions.length}</span>
        </div>

        <div className="quiz-score">
          <span>Score: {correct}/{total}</span>
        </div>

        <div className="quiz-question">
          <h3>{currentQ?.question}</h3>
        </div>

        <div className="quiz-options">
          {currentQ?.options.map((opt, i) => (
            <button 
              key={i} 
              className={`option ${selectedAnswer === opt ? (opt === currentQ.answer ? 'correct' : 'wrong') : ''}`}
              onClick={() => handleQuizAnswer(opt)}
              disabled={selectedAnswer !== null}
            >
              {opt.length > 100 ? opt.substring(0, 100) + '...' : opt}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

export default App;