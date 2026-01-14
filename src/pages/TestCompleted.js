import React, { useContext } from 'react';
import { ExamContext } from '../context/ExamContext'; 
import './TestCompleted.css';

const TestCompleted = ({ onViewResult }) => {
  const { dispatch } = useContext(ExamContext);

  const handleBackToHome = () => {
    dispatch({ type: 'RESET_EXAM' });
    
    localStorage.removeItem('exam_progress');

  };

  return (
    <div className="thankyou-wrapper">
      <div className="thankyou-card">
        <div className="icon-circle">
          <span className="trophy-icon">🏆</span>
        </div>
        <h1>THANKYOU..!</h1>
        <p>You Have successfully completed the Test</p>
        <p className="sub-text">Thank you for appearing in the SDE 1 Online Test. Your responses have been recorded.</p>
        
        <div className="action-area">
          <button className="view-result-btn" onClick={onViewResult}>
            View Result Analysis
          </button>
          <button className="go-home-btn" onClick={handleBackToHome}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestCompleted;