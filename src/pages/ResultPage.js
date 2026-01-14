// import React, { useContext } from 'react';
// import { ExamContext } from '../context/ExamContext';
// import './ResultPage.css';

// const ResultPage = ({ onBackHome }) => {
//   const { state } = useContext(ExamContext);

//   const total = state.questions.length;
//   const correct = state.questions.filter(q => state.answers[q.id] === q.correctAnswer).length;
//   const wrong = total - correct;
//   const score = ((correct / total) * 100).toFixed(1);
  
//   const isPassed = parseFloat(score) >= 40.0;

//   return (
//     <div className="result-analysis-container">
//       <div className="result-header-bar">
//         <button className="back-home-btn" onClick={onBackHome}>
//           ← Back to Home
//         </button>
//         <div className="status-badge-container">
//            {isPassed ? (
//              <span className="badge pass">PASSED</span>
//            ) : (
//              <span className="badge fail">FAILED</span>
//            )}
//         </div>
//         <h2>Result Analysis</h2>
//       </div>

//       <div className="stats-overview">
//         <div className={`stat-card score-card ${isPassed ? 'bg-pass' : 'bg-fail'}`}>
//           <div className="stat-value">{score}%</div>
//           <div className="stat-label">Your Final Score</div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-value">{total}</div>
//           <div className="stat-label">Total Questions</div>
//         </div>
//         <div className="stat-card correct">
//           <div className="stat-value" style={{color: '#10b981'}}>{correct}</div>
//           <div className="stat-label">Correct Answers</div>
//         </div>
//         <div className="stat-card wrong">
//           <div className="stat-value" style={{color: '#f43f5e'}}>{wrong}</div>
//           <div className="stat-label">Incorrect Answers</div>
//         </div>
//       </div>

//       <div className="review-section">
//         <h3 className="section-title">Detailed Review</h3>
//         {state.questions.map((q, idx) => {
//           const userAnswer = state.answers[q.id];
//           const isCorrect = userAnswer === q.correctAnswer;

//           return (
//             <div key={idx} className={`review-card ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
//               <div className="review-q-header">
//                 <span className="review-q-num">Question {idx + 1}</span>
//                 <span className={`indicator-text ${isCorrect ? 'correct-text' : 'wrong-text'}`}>
//                   {isCorrect ? '✓ Correct' : '✗ Incorrect'}
//                 </span>
//               </div>
//               <p className="review-q-text">{q.question}</p>
              
//               <div className="options-review-grid">
//                 {q.options.map((opt, i) => (
//                   <div key={i} className={`rev-opt 
//                     ${opt === q.correctAnswer ? 'correct-highlight' : ''} 
//                     ${opt === userAnswer && !isCorrect ? 'wrong-highlight' : ''}
//                   `}>
//                     {opt}
//                   </div>
//                 ))}
//               </div>
//               <div className="answer-status-footer">
//                  <strong>Correct Answer:</strong> <span className="text-green">{q.correctAnswer}</span>
//                  {userAnswer && <span className="user-ans-info"> | <strong>Your Choice:</strong> {userAnswer}</span>}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default ResultPage;


import React, { useContext, useEffect } from 'react';
import { ExamContext } from '../context/ExamContext';
import './ResultPage.css';

const ResultPage = ({ onBackHome }) => {
  const { state } = useContext(ExamContext);

  // 1. Force Scroll Lock on Body when Analysis opens
  useEffect(() => {
    document.body.style.overflow = 'hidden'; // Body scroll OFF
    return () => {
      document.body.style.overflow = 'auto'; // Body scroll ON (when leaving)
    };
  }, []);

  const total = state.questions.length;
  const correct = state.questions.filter(q => state.answers[q.id] === q.correctAnswer).length;
  const score = ((correct / total) * 100).toFixed(1);
  const isPassed = parseFloat(score) >= 40.0;

  const scrollToQuestion = (id) => {
    const element = document.getElementById(`q-review-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="analysis-outer-container">
      {/* 🟢 SIDEBAR: Fixed and Locked */}
      <aside className="analysis-sidebar">
        <div className="sidebar-header">Question Navigator</div>
        <div className="analysis-grid">
          {state.questions.map((q, idx) => (
            <button 
              key={idx} 
              className={`grid-box ${state.answers[q.id] === q.correctAnswer ? 'green' : 'red'}`}
              onClick={() => scrollToQuestion(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </aside>

      {/* 🔵 CONTENT: The only scrollable part */}
      <main className="analysis-scroll-content">
        <div className="result-header-bar">
          <button className="back-home-btn" onClick={onBackHome}>← Exit Analysis</button>
          <div className={`status-badge ${isPassed ? 'pass' : 'fail'}`}>
            {isPassed ? 'PASSED' : 'FAILED'}
          </div>
        </div>

        <div className="stats-overview">
          <div className={`stat-card ${isPassed ? 'bg-pass' : 'bg-fail'}`}>
            <span className="stat-value">{score}%</span>
            <span className="stat-label">Final Score</span>
          </div>
        </div>

        <div className="review-list">
          {state.questions.map((q, idx) => {
            const userAnswer = state.answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            return (
              <div key={idx} id={`q-review-${idx}`} className={`review-card ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                <div className="review-q-header">
                  <span className="review-q-num">Question {idx + 1}</span>
                  <span className={isCorrect ? 'correct-text' : 'wrong-text'}>
                    {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                </div>
                <p className="review-q-text">{q.question}</p>
                <div className="options-review-grid">
                  {q.options.map((opt, i) => (
                    <div key={i} className={`rev-opt ${opt === q.correctAnswer ? 'correct-highlight' : ''} ${opt === userAnswer && !isCorrect ? 'wrong-highlight' : ''}`}>
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default ResultPage;