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
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser, mail, setMail, isAdmin, setIsAdmin }}>
      {token ? 
        <Accueil /> : 
        <div className='log-container'>
          <Login /> 
          <Register />
        </div>}
    </AuthContext.Provider>
  );
}