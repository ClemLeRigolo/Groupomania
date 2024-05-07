import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { GroupList } from '../components/GroupList';
import { CreateGroup } from '../components/CreateGroup';
import { GroupEdit } from '../components/GroupEdit';
import { API_URL } from '../config';
import { GroupChat } from '../components/GroupChat';
import { UserList } from '../components/UserList';
import '../style/myGroups.css'
import { AdminPage } from '../components/AdminPage';
import { IoIosArrowBack } from "react-icons/io";

export function MyGroups({adminPageOpen, setAdminPageOpen}) {
  const [userGroups, setUserGroups] = useState([]);
  const [adminGroups, setAdminGroups] = useState([]);
  const { token } = useContext(AuthContext); // Utilisez le contexte pour obtenir le token
  const [editingGroup, setEditingGroup] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const handleEdit = (group) => {
    setEditingGroup(group);
    setSelectedGroup(null);
    setAdminPageOpen(false);
  };

  const handleOpenGroup = (group) => {
    setEditingGroup(null);
    setSelectedGroup(group);
    setAdminPageOpen(false);
  };

  useEffect(() => {
    setUserGroups([])
    setAdminGroups([])
    fetch(`${API_URL}/api/groupsmember`, {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => setUserGroups(data.data));

    fetch(`${API_URL}/api/mygroups`, {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => setAdminGroups(data.data));
  }, [token]); // Ajoutez token comme dépendance pour que useEffect se déclenche à nouveau lorsque le token change

  const handleNewGroupCreate = (name) => {
    fetch(`${API_URL}/api/mygroups`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-access-token': `${token}`
      },
      body: JSON.stringify({ name })
    })
      .then(response => response.json())
      .then(data => {
        setAdminGroups([...adminGroups, data.data]);
      });
  };

  const handleGroupDelete = (group) => {
    fetch(`${API_URL}/api/mygroups/${group.id}`, {
      method: 'DELETE',
      headers: {
        'x-access-token': `${token}`
      }
    })
      .then(() => {
        setAdminGroups(adminGroups.filter(g => g.id !== group.id));
        setEditingGroup(null);
      });
  }

  const handleBack = () => {
    setEditingGroup(null);
    setSelectedGroup(null);
    setAdminPageOpen(false);
  };

  return (
    <div className='app-container'>
      <button className={`back-button ${(editingGroup || selectedGroup || adminPageOpen) ? 'active' : ''}`} onClick={handleBack}><IoIosArrowBack /></button>
      <fieldset className={`groups-container ${(!editingGroup && !selectedGroup && !adminPageOpen) ? 'active' : ''}`}>
        <legend>Mes groupes</legend>
        <div className='groups-list'>
          <h4>Ceux dont je suis membre</h4>
          <GroupList groups={userGroups} onEdit={handleOpenGroup} moderate={false} />
        </div>
        <div className='groups-list'>
          <h4>{'Ceux que j\'administre'}</h4>
          <GroupList groups={adminGroups} onEdit={handleEdit} moderate={true} />
        </div>
        <CreateGroup onGroupCreate={handleNewGroupCreate} />
        </fieldset>
        {editingGroup && !adminPageOpen && <GroupEdit group={editingGroup} handleGroupDelete={handleGroupDelete} />}
        {selectedGroup && !adminPageOpen && <GroupChat group={selectedGroup} />}
        {selectedGroup && !adminPageOpen && <UserList group={selectedGroup} />}
        {adminPageOpen && <AdminPage />}
    </div>
  );
}