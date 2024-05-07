import { useContext, useState } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';
import '../style/accueil.css';
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import logo from '../../public/groupomania.png';
import { API_URL } from '../config';
import io from 'socket.io-client';
let socket = io(API_URL);
import logo from 'https://groupomania.osc-fr1.scalingo.io/frontend/groupomania.png';

export function Accueil() {
  const { mail, isAdmin, user } = useContext(AuthContext);
  const [adminPageOpen, setAdminPageOpen] = useState(false);

  const handleLogout = () => {
    console.log('Déconnexion');
    socket.emit('disconnected user', mail);
    localStorage.removeItem('token');
    window.location.reload();
    socket.disconnect();
  }

  return (
    <div className='accueil-container'>
      <div className='header'>
        <div className='title'>
          <img src={logo}/><h1> Groupomania</h1>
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
      <div className='footer'>
        <div className='icons-footer'>
          {isAdmin && (
            <span className='admin-btn' onClick={() => setAdminPageOpen(!adminPageOpen)}><MdAdminPanelSettings /></span>
          )}
          <div className='info-user'>
             <FaUser /> {user}
          </div>
          <div className='logout' onClick={handleLogout}>
            <MdLogout />
          </div>
        </div>
      </div>
    </div>
  );
}