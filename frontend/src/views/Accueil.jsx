import { useContext, useState } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';
import '../style/accueil.css';
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";

export function Accueil() {
  const { mail, isAdmin } = useContext(AuthContext);
  const [adminPageOpen, setAdminPageOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <div className='accueil-container'>
      <div className='header'>
        <div className='title'>
          <img src='../public/groupomania.png'/><h1> Groupomania</h1>
        </div>
        <div className='icons'>
          {isAdmin && (
            <span className='admin-btn' onClick={() => setAdminPageOpen(!adminPageOpen)}><MdAdminPanelSettings /> Administration</span>
          )}
          <div className='info-user'>
             <FaUser /> {mail}
          </div>
          <div className='logout' onClick={handleLogout}>
            <MdLogout />
          </div>
        </div>
      </div>
      <div className='interface'><MyGroups adminPageOpen={adminPageOpen} setAdminPageOpen={setAdminPageOpen} /></div>
    </div>
  );
}