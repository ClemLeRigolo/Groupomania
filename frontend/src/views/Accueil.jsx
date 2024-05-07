import { useContext, useState } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';
import '../style/accueil.css';

export function Accueil() {
  const { mail, isAdmin } = useContext(AuthContext);
  const [adminPageOpen, setAdminPageOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <div className='accueil-container'>
      <div className='info-user'>
        {isAdmin ? <><span onClick={() => setAdminPageOpen(!adminPageOpen)}>Administration |</span><p>{mail} |</p><span onClick={handleLogout}>[Se déconnecter]</span></> : <><p>{mail} |</p><span onClick={handleLogout}>[Se déconnecter]</span></>}
      </div>
      <div className='interface'><MyGroups adminPageOpen={adminPageOpen} setAdminPageOpen={setAdminPageOpen} /></div>
    </div>
  );
}