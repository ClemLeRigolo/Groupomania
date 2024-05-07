import { useState, useEffect } from 'react';
import { AuthContext } from './components/AuthContext';
import Login from './views/Login';
import { Accueil } from './views/Accueil';
import Register from './views/Register';
import './App.css';
import io from 'socket.io-client';
import { API_URL } from './config';
const socket = io(API_URL);
console.log(socket);

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(localStorage.getItem('user') || null);
  const [mail, setMail] = useState(localStorage.getItem('mail') || null);
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') || null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      setMail(localStorage.getItem('mail'));
      setUser(localStorage.getItem('user'));
      setIsAdmin(localStorage.getItem('isAdmin'));
    }
  }, []);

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