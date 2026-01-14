// import React, { createContext, useReducer, useEffect } from 'react';
// import { examReducer, initialState } from './examReducer';

// export const ExamContext = createContext();

// export const ExamProvider = ({ children }) => {
//   const getInitialState = () => {
//     try {
//       const saved = localStorage.getItem('exam_progress');
//       return saved ? JSON.parse(saved) : initialState;
//     } catch (e) {
//       return initialState;
//     }
//   };

//   const [state, dispatch] = useReducer(examReducer, getInitialState());

//   useEffect(() => {
//     localStorage.setItem('exam_progress', JSON.stringify(state));
//   }, [state]);

//   return (
//     <ExamContext.Provider value={{ state, dispatch }}>
//       {children}
//     </ExamContext.Provider>
//   );
// };









import React, { createContext, useReducer, useEffect } from 'react';
import { examReducer, initialState } from './examReducer';

export const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
  
  // 1. Lazy Initializer Function: 
  // Iska fayda ye hai ki ye sirf ek baar chalta hai jab App load hota hai.
  const getInitialState = () => {
    try {
      const saved = localStorage.getItem('exam_progress');
      // Agar localStorage mein data hai, toh wahi se resume karo
      return saved ? JSON.parse(saved) : initialState;
    } catch (e) {
      console.error("Error loading state from localStorage", e);
      return initialState;
    }
  };

  // 2. useReducer mein 3rd argument (getInitialState) pass kiya hai 
  // taaki refresh hone par ye turant localStorage se data uthaye.
  const [state, dispatch] = useReducer(examReducer, initialState, getInitialState);

  // 3. Sync State with LocalStorage:
  // Jab bhi timer 'TICK' ho ya answer 'SELECT' ho, state turant save ho jayegi.
  useEffect(() => {
    localStorage.setItem('exam_progress', JSON.stringify(state));
  }, [state]);

  return (
    <ExamContext.Provider value={{ state, dispatch }}>
      {children}
    </ExamContext.Provider>
  );
};