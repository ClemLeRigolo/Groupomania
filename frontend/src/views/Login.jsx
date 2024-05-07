import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../components/AuthContext';
import '../style/login.css';
import { API_URL } from '../config';
import io from 'socket.io-client';
let socket;


function Login() {
  const { setToken, setUser, mail, setMail, setIsAdmin } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // New state for error message

  useEffect(() => {
    if (mail) {
      setEmail(mail);
    }
  }, [mail]);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex for email validation
    if (!emailRegex.test(event.target.value)) {
      setErrorMessage('Email invalide');
    } else {
      setErrorMessage(''); // Clear error message if email is valid
    }
  };

  const handleLogin = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex for email validation

    if (!emailRegex.test(email) || email.trim() === '' || password.trim() === '') {
      setErrorMessage('Erreur de connexion. Mot de passe ou email invalide.');
      return;
    }

    fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to login');
        }
        socket = io(API_URL);
        socket.emit('connected user', email);

        return response.json();
      })
      .then((data) => {
        setToken(data.token);
        localStorage.setItem('token', data.token); // Stockage du jeton dans le localStorage
        setUser(data.name);
        localStorage.setItem('user', data.name); // Stockage du nom de l'utilisateur dans le localStorage
        setMail(email)
        localStorage.setItem('mail', email); // Stockage de l'email dans le localStorage
        setIsAdmin(data.isAdmin);
        localStorage.setItem('isAdmin', data.isAdmin); // Stockage du statut admin dans le localStorage
        setErrorMessage(''); // Clear error message on successful login
      })
      .catch((error) => {
        console.error('Error:', error);
        setErrorMessage('Failed to login. Please check your email and password.');
      });

  };

  return (
    <div className="login-container">
      <fieldset>
        <legend>Se Connecter</legend>
        <div className='input-field'>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
          />
        </div>
        <div className='input-field'>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {errorMessage && <p>{errorMessage}</p>}
        <button onClick={handleLogin}>Login</button>
      </fieldset>
    </div>
  );
}

export default Login;