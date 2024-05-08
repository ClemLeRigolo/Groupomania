import { useState, useEffect, useContext, useCallback } from 'react';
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
import io from 'socket.io-client';
let socket;

export function MyGroups({adminPageOpen, setAdminPageOpen}) {
  const [userGroups, setUserGroups] = useState([]);
  const [adminGroups, setAdminGroups] = useState([]);
  const { token, mail } = useContext(AuthContext); // Utilisez le contexte pour obtenir le token
  const [editingGroup, setEditingGroup] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [lastOpenedGroupId, setLastOpenedGroupId] = useState(localStorage.getItem('lastOpenedGroupId'));
  const [defaultGroup, setDefaultGroup] = useState(null);

  const handleEdit = (group) => {
    setEditingGroup(group);
    setSelectedGroup(null);
    setAdminPageOpen(false);
  };

  const handleOpenGroup = (group) => {
    setEditingGroup(null);
    setSelectedGroup(group);
    setAdminPageOpen(false);
    localStorage.setItem('lastOpenedGroupId', group.id);
    setLastOpenedGroupId(group.id);
  };

  const fetchGroups = useCallback(async () => {
    await fetch(`${API_URL}/api/groupsmember`, {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => setUserGroups(data.data));

    await fetch(`${API_URL}/api/mygroups`, {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => {
        setAdminGroups(data.data);
        if (data.data.length > 0) {
          setDefaultGroup(data.data[0]);
        }
      }
        );
  }, [token]); // Ajoutez token comme dépendance pour que fetchGroups se déclenche à nouveau lorsque le token change

  const openDefaultGroup = () => {
    if (selectedGroup || !defaultGroup) {
      return true;
    }
    if (lastOpenedGroupId) {
      const lastOpenedGroup = userGroups.find(group => group.id == lastOpenedGroupId);

      if (lastOpenedGroup) {
        setSelectedGroup(lastOpenedGroup);
      } else {
        setSelectedGroup(defaultGroup);
      }
    } else {
      setSelectedGroup(defaultGroup);
    }

    return selectedGroup !== null;
  }

  useEffect(() => {
    setUserGroups([])
    setAdminGroups([])
    fetchGroups();

    socket = io(API_URL); // Remplacez par l'URL de votre serveur

    socket.emit('get connected users');

    socket.on('connected users list', (data) => {
      console.log('Liste connectés:', data);
      setConnectedUsers(data);
    });

    socket.on('new group', (data) => {
      console.log('New group', data);
      fetchGroups();
    });

    socket.on('group removed', (data) => {
      console.log('Group removed', data);
      fetchGroups();
    });

    socket.on('new member list', (data) => {
      console.log('New member list', data);
      if (data.member.email === mail) {
        fetchGroups();
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [token, fetchGroups, mail]); // Ajoutez token comme dépendance pour que useEffect se déclenche à nouveau lorsque le token change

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
        socket.emit('group added', data.data);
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
        socket.emit('group deleted', group);
        setAdminGroups(adminGroups.filter(g => g.id !== group.id));
        setEditingGroup(null);
      });
  }

  const handleBack = () => {
    console.log("back")
    setEditingGroup(null);
    setSelectedGroup(null);
    setAdminPageOpen(false);
  };

  if (!selectedGroup && userGroups.length > 0 && !editingGroup && !adminPageOpen && window.innerWidth > 768) {
    openDefaultGroup();
  }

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
        {editingGroup && !adminPageOpen && <GroupEdit group={editingGroup} handleGroupDelete={() => handleGroupDelete(editingGroup)} />}
        {selectedGroup && !adminPageOpen && <GroupChat group={selectedGroup} />}
        {selectedGroup && !adminPageOpen && <UserList group={selectedGroup} connectedUsers={connectedUsers} />}
        {adminPageOpen && <AdminPage />}
    </div>
  );
}