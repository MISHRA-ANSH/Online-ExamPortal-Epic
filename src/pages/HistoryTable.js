import React, { useState, useEffect } from 'react';
import './HistoryTable.css';

const HistoryTable = () => {
  const [histories, setHistories] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('exam_histories') || "[]");
    
    const currentUserEmail = localStorage.getItem('currentUserEmail');

    const filteredData = savedData.filter(item => item.email === currentUserEmail);
    
    setHistories(filteredData);
  }, []);

  const handleViewDetails = (testData) => {
    setSelectedResult(testData);
  };

  if (selectedResult) {
    return (
      <div className="history-review-wrapper">
        <div className="review-header">
          <button className="backk-btn" onClick={() => setSelectedResult(null)}>
            ← Back
          </button>
          <h2>Review: {selectedResult.name}</h2>
          <div className="review-summary-pills">
            <span className="pill total">Total: {selectedResult.questions}</span>
            <span className="pill correct">Correct: {selectedResult.right}</span>
            <span className="pill wrong">Wrong: {selectedResult.wrong}</span>
          </div>
        </div>

        <div className="questions-review-list">
          {selectedResult.allDetails && selectedResult.allDetails.length > 0 ? (
            selectedResult.allDetails.map((item, idx) => (
              <div key={idx} className={`review-card ${item.userAnswer === item.correctAnswer ? 'correct-card' : 'wrong-card'}`}>
                <div className="q-header">
                  <span className="q-num">Q{idx + 1}</span>
                  <p className="q-text-review">{item.question}</p>
                </div>

                <div className="options-review-grid">
                  {item.options.map((opt, i) => {
                    const isCorrect = opt === item.correctAnswer;
                    const isUserChoice = opt === item.userAnswer;
                    
                    let optClass = "opt-review";
                    if (isCorrect) optClass += " correct-opt";
                    if (isUserChoice && !isCorrect) optClass += " wrong-opt";

                    return (
                      <div key={i} className={optClass}>
                        {opt}
                        {isCorrect && <span className="label-tick">✔ Correct Answer</span>}
                        {isUserChoice && !isCorrect && <span className="label-cross">✖ Your Choice</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="no-detail-msg">Detailed history not available.</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="table-card">
        <div className="table-title-bar">My Exam Histories</div>
        <div className="table-responsive">
          <table className="custom-history-table">
            <thead>
              <tr>
                <th>Exam Name</th>
                <th>Questions</th>
                <th>Right</th>
                <th>Wrong</th>
                <th>Score</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {histories.length > 0 ? (
                histories.map((item, index) => (
                  <tr key={index}>
                    <td className="exam-name">{item.name}</td>
                    <td>{item.questions}</td>
                    <td className="text-success">{item.right}</td>
                    <td className="text-danger">{item.wrong}</td>
                    <td className="score-cell">{item.score}</td>
                    <td>{item.date}</td>
                    <td className="action-btns">
                      <button className="icon-btn view" title="View Result" onClick={() => handleViewDetails(item)}>
                        👁️
                      </button>
                      <button className="icon-btn download" title="Download PDF">⬇️</button>
                    </td>
                  </tr>
                )
              )) : (
                <tr>
                  <td colSpan="7" className="no-data" style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                    <strong>No exam records found.</strong> <br/>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryTable;