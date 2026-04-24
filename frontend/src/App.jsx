import { useState } from 'react';
import Login from './components/Login';
import UserDetails from './components/UserDetails';
import Quiz from './components/Quiz';
import Report from './components/Report';

function App() {
  const [screen, setScreen] = useState('auth');
  const [user, setUser] = useState({});
  const [authError, setAuthError] = useState(false);
  const [reportData, setReportData] = useState(null);

  const handleLogin = (u, p) => {
    if (u === 'user123' && p === '90143514') {
      setAuthError(false);
      setScreen('login');
    } else {
      setAuthError(true);
    }
  };

  const handleDetailsSubmit = (details) => {
    setUser(details);
    setScreen('quiz');
  };

  const handleQuizComplete = (data) => {
    setReportData(data);
    setScreen('report');
  };

  return (
    <>
      <div className="amb a1 fixed rounded-full pointer-events-none z-0 blur-[100px] opacity-[0.13] w-[600px] h-[600px] bg-gold -top-[200px] -right-[200px]"></div>
      <div className="amb a2 fixed rounded-full pointer-events-none z-0 blur-[100px] opacity-[0.13] w-[500px] h-[500px] bg-blue -bottom-[150px] -left-[150px]"></div>
      <div className="amb a3 fixed rounded-full pointer-events-none z-0 blur-[100px] opacity-[0.13] w-[350px] h-[350px] bg-purple top-[45%] left-[25%]"></div>

      {screen === 'auth' && <Login onLogin={handleLogin} authError={authError} />}
      {screen === 'login' && <UserDetails onSubmit={handleDetailsSubmit} />}
      {screen === 'quiz' && <Quiz onComplete={handleQuizComplete} />}
      {screen === 'report' && <Report user={user} reportData={reportData} />}
    </>
  );
}

export default App;
