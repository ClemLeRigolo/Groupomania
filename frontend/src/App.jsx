import { useState } from 'react';
import { AuthContext } from './components/AuthContext';
import Login from './views/Login';
import { Accueil } from './views/Accueil';
import Register from './views/Register';
import './App.css';

export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [mail, setMail] = useState(null);

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser, mail, setMail }}>
      {token ? 
        <Accueil /> : 
        <div className='log-container'>
          <Login /> 
          <Register />
        </div>}
    </AuthContext.Provider>
  );
}