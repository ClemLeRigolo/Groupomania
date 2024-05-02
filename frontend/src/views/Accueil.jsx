import { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';

export function Accueil() {
  const { mail } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <div>
      <p>{mail}|<span onClick={handleLogout}>[Se déconnecter]</span></p>
      <MyGroups />
    </div>
  );
}