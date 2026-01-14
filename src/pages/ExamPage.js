// import React, { useContext, useEffect } from 'react';
// import { ExamContext } from '../context/ExamContext';
// import QuestionPalette from '../components/exam/QuestionPalette';
// import ProgressBar from '../components/exam/ProgressBar';
// import './ExamPage.css';

// const ExamPage = () => {
//   const { state, dispatch } = useContext(ExamContext);
//   const currentQ = state.questions[state.currentQuestionIndex];

//   const handleSubmit = () => {
//     console.log("Submitting Test and Saving History...");

//     try {
//       const totalQuestions = state.questions.length;
//       const correct = state.questions.filter(q => state.answers[q.id] === q.correctAnswer).length;
//       const wrong = totalQuestions - correct;
//       const scorePercentage = ((correct / totalQuestions) * 100).toFixed(1) + "%";

//       const newHistoryRecord = {
//         name: "SDE 1 Online Test",
//         questions: totalQuestions,
//         right: correct,
//         wrong: wrong,
//         score: scorePercentage,
//         date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        
//         allDetails: state.questions.map(q => ({
//           question: q.question,
//           options: q.options,
//           correctAnswer: q.correctAnswer,
//           userAnswer: state.answers[q.id] || "Not Attempted"
//         }))
//       };

//       const existingHistory = JSON.parse(localStorage.getItem('exam_histories') || "[]");
//       localStorage.setItem('exam_histories', JSON.stringify([newHistoryRecord, ...existingHistory]));
      
//       console.log("Full Detailed Record Saved!");

//       dispatch({ type: 'SUBMIT_EXAM' });
//     } catch (error) {
//       console.error("Error in saving history:", error);
//     }
//   };

//   useEffect(() => {
//     const timer = setInterval(() => {
//       if (state.timeLeft > 0) {
//         dispatch({ type: 'TICK' });
//       } else {
//         handleSubmit(); 
//       }
//     }, 1000);
//     return () => clearInterval(timer);
//   }, [state.timeLeft, dispatch]);

//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const handleNext = () => {
//     if (state.currentQuestionIndex < state.questions.length - 1) {
//       dispatch({ type: 'NAVIGATE', payload: state.currentQuestionIndex + 1 });
//     }
//   };

//   const handleSkip = () => {
//     handleNext();
//   };

//   if (!currentQ) return <div className="loading">Loading Questions...</div>;

//   return (
//     <div className="exam-wrapper">
//       <header className="exam-header">
//         <div className="exam-logo"><span className="ls-logo">EWT</span> online-exam</div>
//         <div className="exam-title-main">Online Examination Portal</div>
//       </header>

//       <div className="exam-sub-header">
//         <h2 className="exam-name-text">Exam: SDE 1 Test</h2>
//         <div className="timer-section">
//           <span className="timer-icon">⏱</span> Time Left: {formatTime(state.timeLeft)}
//         </div>
//       </div>

//       <ProgressBar />

//       <div className="main-exam-layout">
   
//         <div className="question-section">
//           <fieldset className="question-fieldset">
//             <legend>Question No. {state.currentQuestionIndex + 1}</legend>
//             <div className="question-content">
//               <p className="q-text">{currentQ.question}</p>
              
//               <div className="options-list">
//                 {currentQ.options.map((opt, i) => (
//                   <label key={i} className={`option-item ${state.answers[currentQ.id] === opt ? 'selected' : ''}`}>
//                     <input 
//                       type="radio" 
//                       name={`question-${currentQ.id}`} 
//                       checked={state.answers[currentQ.id] === opt}
//                       onChange={() => dispatch({ 
//                         type: 'SELECT_OPTION', 
//                         payload: { qId: currentQ.id, option: opt } 
//                       })}
//                     />
//                     <span className="opt-text">{opt}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           </fieldset>

         
//           <div className="action-buttons">
//             <button className="skip-btn" onClick={handleSkip}>Skip Question</button>
            
//             {state.currentQuestionIndex === state.questions.length - 1 ? (
//               <button className="final-submit-btn-inline" onClick={handleSubmit}>
//                 Final Submit
//               </button>
//             ) : (
//               <button className="save-next-btn" onClick={handleNext}>
//                 Save & Next →
//               </button>
//             )}
//           </div>
//         </div>

//         <QuestionPalette onSubmit={handleSubmit} />
//       </div>
//     </div>
//   );
// };

//  export default ExamPage;







import React, { useContext, useEffect, useState } from 'react';
import { ExamContext } from '../context/ExamContext';
import QuestionPalette from '../components/exam/QuestionPalette';
import ProgressBar from '../components/exam/ProgressBar';
import './ExamPage.css';

const ExamPage = () => {
  const { state, dispatch } = useContext(ExamContext);
  const [showSummary, setShowSummary] = useState(false); 
  const currentQ = state.questions[state.currentQuestionIndex];

  const processFinalSubmit = () => {
    try {
      const totalQuestions = state.questions.length;
      const correct = state.questions.filter(q => state.answers[q.id] === q.correctAnswer).length;
      const wrong = totalQuestions - correct;
      const scorePercentage = ((correct / totalQuestions) * 100).toFixed(1) + "%";
      
      const currentUserEmail = localStorage.getItem('currentUserEmail') || "guest@user.com";

      const newHistoryRecord = {
        email: currentUserEmail,
        name: "SDE 1 Technical Assessment",
        questions: totalQuestions,
        right: correct,
        wrong: wrong,
        score: scorePercentage,
        date: new Date().toLocaleDateString('en-GB', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric' 
        }),
        allDetails: state.questions.map(q => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          userAnswer: state.answers[q.id] || "Not Attempted"
        }))
      };

      const existingHistory = JSON.parse(localStorage.getItem('exam_histories') || "[]");
      localStorage.setItem('exam_histories', JSON.stringify([newHistoryRecord, ...existingHistory]));
      
      localStorage.removeItem('exam_progress');

      dispatch({ type: 'SUBMIT_EXAM' });
    } catch (error) {
      console.error("Critical: Data Sync Failed", error);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (state.timeLeft > 0) {
        dispatch({ type: 'TICK' });
      } else {
        processFinalSubmit(); 
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [state.timeLeft, dispatch]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleNext = () => {
    if (state.currentQuestionIndex < state.questions.length - 1) {
      dispatch({ type: 'NAVIGATE', payload: state.currentQuestionIndex + 1 });
    }
  };

  if (!currentQ) return <div className="loading">Initializing Assessment...</div>;

  const totalQuestions = state.questions.length;
  const answeredCount = Object.keys(state.answers).length;
  const skippedCount = totalQuestions - answeredCount;

  return (
    <div className="exam-wrapper">
      <header className="exam-header">
        <div className="exam-logo"><span className="ls-logo">EWT</span> Online-Assessment</div>
        <div className="exam-title-main">Candidate Portal</div>
      </header>

      <div className="exam-sub-header">
        <h2 className="exam-name-text">Assessment: SDE 1 Full-Stack Test</h2>
        <div className="timer-section">
          <strong>Time Remaining: {formatTime(state.timeLeft)}</strong>
        </div>
      </div>

      <ProgressBar />

      <div className="main-exam-layout">
        <div className="question-section">
          <fieldset className="question-fieldset">
            <legend>Question No. {state.currentQuestionIndex + 1}</legend>
            <div className="question-content">
              <p className="q-text">{currentQ.question}</p>
              
              <div className="options-list">
                {currentQ.options.map((opt, i) => (
                  <label key={i} className={`option-item ${state.answers[currentQ.id] === opt ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name={`question-${currentQ.id}`} 
                      checked={state.answers[currentQ.id] === opt}
                      onChange={() => dispatch({ 
                        type: 'SELECT_OPTION', 
                        payload: { qId: currentQ.id, option: opt } 
                      })}
                    />
                    <span className="opt-text">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </fieldset>

          <div className="action-buttons">
            <button className="skip-btn" onClick={handleNext}>Skip</button>
            
            {state.currentQuestionIndex === state.questions.length - 1 ? (
              <button className="final-submit-btn-inline" onClick={() => setShowSummary(true)}>
                Finish Examination
              </button>
            ) : (
              <button className="save-next-btn" onClick={handleNext}>
                Save & Continue →
              </button>
            )}
          </div>
        </div>

        <QuestionPalette onSubmit={() => setShowSummary(true)} />
      </div>

      {showSummary && (
        <div className="modal-overlay">
          <div className="summary-modal">
            <div className="summary-icon">⚠️</div>
            <h3>Examination Summary</h3>
            <p className="summary-subtitle">Please review your progress before final submission.</p>
            
            <div className="summary-stats-grid">
              <div className="stat-item">
                <span className="stat-label">Total Ques</span>
                <span className="stat-value">{totalQuestions}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Answered</span>
                <span className="stat-value text-success">{answeredCount}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Unattempted</span>
                <span className="stat-value text-danger">{skippedCount}</span>
              </div>
            </div>

            <p className="warning-text">
              Are you sure you want to end your examination session? 
              <br />You won't be able to modify your answers after this.
            </p>
            
            <div className="summary-actions">
              <button className="btn-cancel" onClick={() => setShowSummary(false)}>
                Back to Exam
              </button>
              <button className="btn-confirm" onClick={processFinalSubmit}>
                Final Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamPage;