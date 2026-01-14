import React, { useContext, useState, useEffect } from 'react';
import { ExamContext } from './context/ExamContext';
import DashboardPage from './pages/DashboardPage';
import ExamPage from './pages/ExamPage';
import ResultPage from './pages/ResultPage';
import TestCompleted from './pages/TestCompleted';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './components/RegistrationPage';
import EditProfileModal from './components/EditProfileModal';
import questionsData from './data/questions.json';

function App() {
  const context = useContext(ExamContext);

  // States
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [candidateInfo, setCandidateInfo] = useState(() => {
    const saved = localStorage.getItem('candidateInfo');
    return saved ? JSON.parse(saved) : { name: '', email: '' };
  });

  const [isRegistering, setIsRegistering] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Persistence
  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
    localStorage.setItem('candidateInfo', JSON.stringify(candidateInfo));
  }, [isLoggedIn, candidateInfo]);

  if (!context) return null;
  const { state, dispatch } = context;

  // Handlers
  const handleLoginSuccess = () => setIsLoggedIn(true);

  const handleTakeTestClick = () => {
    setCandidateInfo({ name: '', email: '' }); 
    setIsRegistering(true); 
  };

  const handleFinalStartTest = (candidateData) => {
    if (!candidateData?.email) {
      alert("Please provide a valid email.");
      return;
    }

    const history = JSON.parse(localStorage.getItem('exam_histories') || "[]");

    const alreadyDone = history.some(h =>
      h?.email && h.email.toLowerCase() === candidateData.email.toLowerCase()
    );

    if (alreadyDone) {
      alert("❌ User already exists! You have already taken this test.");
      setIsRegistering(false);
      return;
    }

    // New candidate setup
    setCandidateInfo(candidateData);
    localStorage.setItem('currentUserEmail', candidateData.email);

    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const isAlreadySaved = existingUsers.some(u =>
      u?.email && u.email.toLowerCase() === candidateData.email.toLowerCase()
    );

    if (!isAlreadySaved) {
      existingUsers.push(candidateData);
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
    }

    setIsRegistering(false);
    dispatch({
      type: 'START_EXAM',
      payload: {
        questions: questionsData.questions,
        duration: questionsData.durationMinutes,
        candidate: candidateData
      }
    });
  };

  const handleSaveProfile = (updatedData) => {
    setCandidateInfo(updatedData);
    localStorage.setItem('currentUserEmail', updatedData?.email);
    setIsEditingProfile(false);
  };

  const handleGoHome = () => {
    setShowAnalysis(false);
    dispatch({ type: 'RESET_EXAM' });
  };

  const handleLogout = () => {
    localStorage.clear();
    localStorage.setItem("isLoggedIn", 'false')
    window.location.reload();
  };

  // Rendering Priority
  if (!isLoggedIn) return <LoginPage onLogin={handleLoginSuccess} />;

  if (state.isExamStarted && !state.isExamFinished) {
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 2000, backgroundColor: '#fff', overflowY: 'auto' }}>
        <ExamPage />
      </div>
    );
  }

  if (state.isExamFinished) {
    if (!showAnalysis) return <TestCompleted onViewResult={() => setShowAnalysis(true)} />;
    return <ResultPage onBackHome={handleGoHome} />;
  }

  return (
    <div className="App" style={{ position: 'relative', minHeight: '100vh' }}>
      <DashboardPage
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onTakeTest={handleTakeTestClick}
        onEditDetails={() => setIsEditingProfile(true)}
        candidateInfo={candidateInfo}
        onLogout={handleLogout}
      />

      {isRegistering && (
        <RegistrationPage
          initialData={{ name: '', email: '' }}
          onStartTest={handleFinalStartTest}
          onCancel={() => setIsRegistering(false)}
        />
      )}

      {isEditingProfile && (
        <EditProfileModal
          initialData={candidateInfo}
          onSave={handleSaveProfile}
          onCancel={() => setIsEditingProfile(false)}
        />
      )}
    </div>
  );
}

export default App;