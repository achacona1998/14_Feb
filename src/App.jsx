import { useState } from 'react';
import Login from './components/Login';
import Rose from './components/Rose';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLogin = (name) => {
    setUserName(name);
    setIsLoggedIn(true);
  };

  return (
    <>
      {isLoggedIn ? (
        <Rose name={userName} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;
