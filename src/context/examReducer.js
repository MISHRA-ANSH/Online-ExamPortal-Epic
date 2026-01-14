// const savedState = JSON.parse(localStorage.getItem('exam_state'));

// export const initialState = savedState || {
//   isExamStarted: false,
//   isExamFinished: false,
//   currentQuestionIndex: 0,
//   answers: {},
//   timeLeft: 0,
//   questions: [] 
// };

// export function examReducer(state, action) {
//   switch (action.type) {
//     case 'START_EXAM':
//       return { 
//         ...state, 
//         isExamStarted: true, 
//         isExamFinished: false,
//         currentQuestionIndex: 0,
//         answers: {}, 
//         questions: action.payload.questions || [], 
//         timeLeft: (action.payload.duration || 10) * 60 
//       };

//     case 'TICK':
//       return { ...state, timeLeft: state.timeLeft - 1 };

//     case 'SELECT_OPTION':
//       return {
//         ...state,
//         answers: { ...state.answers, [action.payload.qId]: action.payload.option } 
//       };

//     case 'NAVIGATE':
//       if (action.payload < 0 || action.payload >= state.questions.length) return state;
//       return { ...state, currentQuestionIndex: action.payload }; 

//     case 'SUBMIT_EXAM':
//       return { 
//         ...state, 
//         isExamFinished: true, 
//         isExamStarted: false 
//       };

//     case 'RESET_EXAM':
//       return {
//         ...initialState, 
//         questions: state.questions || [] 
//       };

//     default:
//       return state;
//   }
// }

export const initialState = {
  isExamStarted: false,
  isExamFinished: false,
  currentQuestionIndex: 0,
  answers: {},
  timeLeft: 0,
  questions: [] 
};

export function examReducer(state, action) {
  switch (action.type) {
    case 'START_EXAM':
      return { 
        ...state, 
        isExamStarted: true, 
        isExamFinished: false,
        currentQuestionIndex: 0,
        answers: {}, 
        questions: action.payload.questions || [], 
        timeLeft: (action.payload.duration || 10) * 60 
      };

    case 'TICK':
      return { ...state, timeLeft: Math.max(0, state.timeLeft - 1) };

    case 'SELECT_OPTION':
      return {
        ...state,
        answers: { ...state.answers, [action.payload.qId]: action.payload.option } 
      };

    case 'NAVIGATE':
      return { ...state, currentQuestionIndex: action.payload }; 

    case 'SUBMIT_EXAM':
      return { ...state, isExamFinished: true, isExamStarted: false };

    case 'RESET_EXAM':
      return { ...initialState };

    default:
      return state;
  }
}