import { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';
import '../style/accueil.css';

export function Accueil() {
  const { mail } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <div className='accueil-container'>
      <div className='info-user'><p>{mail} |</p><span onClick={handleLogout}>[Se déconnecter]</span></div>
      <div className='interface'><MyGroups /></div>
    </div>
  );
}