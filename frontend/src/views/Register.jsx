import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../components/AuthContext';
import { API_URL } from '../config';
import '../style/register.css';

export default function Register() {
    const { setMail } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex for email validation

    if (!emailRegex.test(registerEmail) || registerEmail.trim() === '' || password.trim() === '' || confirmPassword.trim() === '') {
      setErrorMessage('Invalid email or password.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email: registerEmail, password }),
        })
        .then((response) => {
            if (!response.ok) {
            throw new Error('Failed to register');
            }
            return response.json();
        })
        .catch((error) => {
            console.error('Error:', error);
            setErrorMessage('Failed to register. Please check your email and password.');
        });

    setMail(registerEmail);
    setName('');
    setRegisterEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrorMessage('');
  };

  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex for email validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/; // Regex for password validation

    if (!emailRegex.test(registerEmail) && registerEmail.trim() !== '') {
      setErrorMessage('Email invalide.');
      return;
    }

    if (!passwordRegex.test(password) && password.trim() !== '') {
      setErrorMessage('Le mot de passe doit contenir au moins 8 caractères, une lettre majuscule, une lettre minuscule, un chiffre et un caractère spécial.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Les mots de passe ne correspondent pas.');
      return;
    }

    setErrorMessage(''); // Clear error message if all validations pass
  }, [registerEmail, password, confirmPassword]);

  return (
    <div className="register-container">
      <fieldset>
        <legend>Pas encore de compte ? Enregistrez vous</legend>
        <div>
          <label htmlFor="name">Nom:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="registerEmail">Email:</label>
          <input
            type="email"
            id="registerEmail"
            value={registerEmail}
            onChange={(event) => setRegisterEmail(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="registerPassword"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>
        <button onClick={handleRegister}>{'S\'inscrire'}</button>
        {errorMessage && <p>{errorMessage}</p>}
      </fieldset>
    </div>
  );
}