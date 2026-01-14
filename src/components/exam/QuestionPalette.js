// import React, { useContext } from 'react';
// import { ExamContext } from '../../context/ExamContext';

// const QuestionPalette = ({ onSubmit }) => { 
//   const { state, dispatch } = useContext(ExamContext);

//   return (
//     <aside className="grid-sidebar">
//       <div className="status-header">Questions Status</div>
//       <div className="questions-grid">
//         {state.questions.map((_, idx) => (
//           <button 
//             key={idx}
//             className={`grid-num ${state.currentQuestionIndex === idx ? 'active' : ''} ${state.answers[state.questions[idx].id] ? 'attempted' : ''}`}
//             onClick={() => dispatch({ type: 'NAVIGATE', payload: idx })}
//           >
//             {idx + 1}
//           </button>
//         ))}
//       </div>
//       <div className="legend-area">
//         <div className="legend-item">
//           <span className="dot attempted"></span> Attempted
//         </div>
//         <div className="legend-item">
//           <span className="dot not-attempted"></span> Not Attempted
//         </div>
//       </div>
      
//       <button 
//         className="final-submit-btn" 
//         onClick={() => {
//           if (window.confirm("Are you sure you want to finish the exam?")) {
//             onSubmit(); 
//           }
//         }}
//       >
//         Submit Test
//       </button>
//     </aside>
//   );
// };

// export default QuestionPalette;




import React, { useContext } from 'react';
import { ExamContext } from '../../context/ExamContext';

const QuestionPalette = ({ onSubmit }) => { 
  const { state, dispatch } = useContext(ExamContext);

  return (
    <aside className="grid-sidebar">
      <div className="status-header">Questions Status</div>
      <div className="questions-grid">
        {state.questions.map((_, idx) => (
          <button 
            key={idx}
            className={`grid-num ${state.currentQuestionIndex === idx ? 'active' : ''} ${state.answers[state.questions[idx].id] ? 'attempted' : ''}`}
            onClick={() => dispatch({ type: 'NAVIGATE', payload: idx })}
          >
            {idx + 1}
          </button>
        ))}
      </div>
      <div className="legend-area">
        <div className="legend-item">
          <span className="dot attempted"></span> Attempted
        </div>
        <div className="legend-item">
          <span className="dot not-attempted"></span> Not Attempted
        </div>
      </div>
      
      <button 
        className="final-submit-btn" 
        onClick={onSubmit} 
      >
        Submit Test
      </button>
    </aside>
  );
};

export default QuestionPalette;