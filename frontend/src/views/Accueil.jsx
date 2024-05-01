import { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';

export function Accueil() {
  const { user } = useContext(AuthContext);
  console.log(user);
  return <h1>Bienvenue, {user}!</h1>;
}