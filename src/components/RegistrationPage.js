// import React, { useState, useEffect } from 'react';
// import './RegistrationPage.css';

// const RegistrationPage = ({ onStartTest, onCancel, initialData }) => {
//   const [candidate, setCandidate] = useState({ 
//     name: initialData?.name || '', 
//     email: initialData?.email || '' 
//   });
//   const [error, setError] = useState('');
//   const [isAgreed, setIsAgreed] = useState(false);

//   useEffect(() => {
//     if (initialData) {
//       setCandidate({ name: initialData.name, email: initialData.email });
//     }
//   }, [initialData]);

//   const handleConfirm = (e) => {
//     e.preventDefault();

//     const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

//     const isDuplicate = existingUsers.some(user => 
//       (user.email.toLowerCase() === candidate.email.toLowerCase() || 
//        user.name.toLowerCase() === candidate.name.toLowerCase()) &&
//       (user.email.toLowerCase() !== initialData?.email?.toLowerCase())
//     );

//     if (isDuplicate) {
//       setError("❌ User already exist! You have already taken this test.");
//       return; 
//     }

//     setError('');
//     onStartTest(candidate);
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <button className="close-modal" onClick={onCancel}>&times;</button>
//         <div className="reg-header">
//           <h2>{initialData?.name ? "Update Details" : "Candidate Details"}</h2>
//           <p>Please confirm your information before starting the exam.</p>
//         </div>

//         <form onSubmit={handleConfirm} className="reg-form">
//           <div className="input-group-row">
//             <input 
//               type="text" 
//               placeholder="Full Name" 
//               value={candidate.name}
//               required 
//               onChange={(e) => setCandidate({...candidate, name: e.target.value})} 
//             />
//             <input 
//               type="email" 
//               placeholder="Email Address" 
//               value={candidate.email} 
//               required 
//               onChange={(e) => setCandidate({...candidate, email: e.target.value})} 
//             />
//           </div>

//           {error && <div className="error-msg-box">{error}</div>}
          
//           <div className="rules-box">
//             <h4>📋 Exam Rules & Regulations:</h4>
//             <ul>
//               <li><strong>1. Single Attempt:</strong> Only one attempt is allowed per candidate.</li>
//               <li><strong>2. Time Limit:</strong> Once started, the timer cannot be paused.</li>
//               <li><strong>3. Auto Submit:</strong> Test will be auto-submitted when the time expires.</li>
//               <li><strong>4. Browser:</strong> Do not refresh the page or switch tabs.</li>
//               <li><strong>5. Navigation:</strong> You can skip and return to any question.</li>
//               <li><strong>6. Passing:</strong> 40% required to clear.</li>
//               <li><strong>7. Integrity:</strong> Cheating leads to disqualification.</li>
//               <li><strong>8. Results:</strong> Analysis shown after submission.</li>
//             </ul>
//           </div>

//           <div className="modal-footer">
//             <label className="checkbox-container">
//               <input 
//                 type="checkbox" 
//                 checked={isAgreed} 
//                 onChange={(e) => setIsAgreed(e.target.checked)} 
//               />
//               <span className="checkmark"></span>
//               I agree to all the examination rules.
//             </label>

//             <button 
//               type="submit" 
//               className={`confirm-btn ${!isAgreed ? 'disabled-btn' : ''}`}
//               disabled={!isAgreed}
//             >
//               {initialData?.name ? "UPDATE & PROCEED" : "CONFIRM & START TEST"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RegistrationPage;






import React, { useState, useEffect } from 'react';
import './RegistrationPage.css';

const RegistrationPage = ({ onStartTest, onCancel, initialData }) => {
  // State Initialization
  const [candidate, setCandidate] = useState({ 
    name: initialData?.name || '', 
    email: initialData?.email || '' 
  });
  const [error, setError] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);

  // ✅ Forcefully reset form when initialData changes (Take Test click)
  useEffect(() => {
    setCandidate({ 
      name: initialData?.name || '', 
      email: initialData?.email || '' 
    });
    setError(''); // Clear previous errors
    setIsAgreed(false); // Reset checkbox
  }, [initialData]);

  const handleConfirm = (e) => {
    e.preventDefault();

    // 1. Basic Validation
    if (!candidate.name.trim() || !candidate.email.trim()) {
      setError("❌ Please fill in all details.");
      return;
    }

    // ✅ 2. DUPLICATE CHECK: Using exam_histories (The most reliable source)
    const history = JSON.parse(localStorage.getItem('exam_histories') || '[]');
    
    // Check if this email has already completed the test
    const isAlreadyAttempted = history.some(user => 
      user?.email?.toLowerCase() === candidate.email.toLowerCase()
    );

    if (isAlreadyAttempted) {
      setError("❌ Access Denied! This candidate has already completed the assessment.");
      return; 
    }

    setError('');
    onStartTest(candidate);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-modal" onClick={onCancel}>&times;</button>
        
        <div className="reg-header">
          <h2>{initialData?.name ? "Verify Information" : "Candidate Registration"}</h2>
          <p>Please confirm your details before starting the examination.</p>
        </div>

        <form onSubmit={handleConfirm} className="reg-form">
          <div className="input-group-row">
            <input 
              type="text" 
              placeholder="Full Name" 
              value={candidate.name}
              required 
              onChange={(e) => setCandidate({...candidate, name: e.target.value})} 
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={candidate.email} 
              required 
              onChange={(e) => setCandidate({...candidate, email: e.target.value})} 
            />
          </div>

          {/* Error Message Box */}
          {error && <div className="error-msg-box" style={{
            background: '#fee2e2', color: '#b91c1c', padding: '10px', 
            borderRadius: '8px', fontSize: '13px', marginBottom: '15px',
            border: '1px solid #f87171', fontWeight: 'bold'
          }}>{error}</div>}
          
          <div className="rules-box">
            <h4>📋 Exam Rules & Regulations:</h4>
            <ul>
              <li><strong>1. Single Attempt:</strong> Only one attempt is allowed per candidate.</li>
              <li><strong>2. Time Limit:</strong> Once started, the timer cannot be paused.</li>
              <li><strong>3. Auto Submit:</strong> Test will auto-submit when the time expires.</li>
              <li><strong>4. Integrity:</strong> Switching tabs or refreshing may lead to disqualification.</li>
              <li><strong>5. Passing:</strong> Minimum 40% aggregate required to pass.</li>
            </ul>
          </div>

          <div className="modal-footer">
            <label className="checkbox-container">
              <input 
                type="checkbox" 
                checked={isAgreed} 
                onChange={(e) => setIsAgreed(e.target.checked)} 
              />
              <span className="checkmark"></span>
              I agree to all the examination rules.
            </label>

            <button 
              type="submit" 
              className={`confirm-btn ${!isAgreed ? 'disabled-btn' : ''}`}
              disabled={!isAgreed}
            >
              {initialData?.name ? "UPDATE & PROCEED" : "CONFIRM & START TEST"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;