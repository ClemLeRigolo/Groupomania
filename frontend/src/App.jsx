import { useState } from 'react';
import { AuthContext } from './components/AuthContext';
import Login from './views/Login';
import { Accueil } from './views/Accueil';
import Register from './views/Register';


export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [mail, setMail] = useState(null);

  console.log(user);

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser, mail, setMail }}>
      {token ? 
        <Accueil /> : 
        <>
          <Login /> 
          <Register />
        </>}
    </AuthContext.Provider>
  );
}