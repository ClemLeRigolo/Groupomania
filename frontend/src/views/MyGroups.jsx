import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { GroupList } from '../components/GroupList';
import { CreateGroup } from '../components/CreateGroup';
import { GroupEdit } from '../components/GroupEdit';
import { API_URL } from '../config';

export function MyGroups() {
  const [userGroups, setUserGroups] = useState([]);
  const [adminGroups, setAdminGroups] = useState([]);
  const { token } = useContext(AuthContext); // Utilisez le contexte pour obtenir le token
  const [editingGroup, setEditingGroup] = useState(null);

  const handleEdit = (group) => {
    setEditingGroup(group);
  };

  useEffect(() => {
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
        console.log(data);
        const newGroup = { id: data.id, name };
        setAdminGroups([...adminGroups, newGroup]);
      });
  };

  console.log("user groups",userGroups);
  console.log("admin groups",adminGroups);

  return (
    <>
      <fieldset>
        <legend>Mes groupes</legend>
        <h4>Ceux dont je suis membre</h4>
        <GroupList groups={userGroups} onEdit={handleEdit} />
        <hr />
        <h4>Ceux dont je suis admin</h4>
        <GroupList groups={adminGroups} onEdit={handleEdit} />
        <CreateGroup onGroupCreate={handleNewGroupCreate} />
        </fieldset>
        {editingGroup && <GroupEdit group={editingGroup} />}
    </>
  );
}