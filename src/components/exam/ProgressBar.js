import React, { useContext } from 'react';
import { ExamContext } from '../../context/ExamContext';

const ProgressBar = () => {
  const { state } = useContext(ExamContext);
  
  const progress = ((state.currentQuestionIndex + 1) / state.questions.length) * 100;

  return (
    <div className="progress-container">
      <div 
        className="progress-bar" 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;