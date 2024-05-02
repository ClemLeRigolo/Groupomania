import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { GroupList } from '../components/GroupList';
import { CreateGroup } from '../components/CreateGroup';

export function MyGroups() {
  const [userGroups, setUserGroups] = useState([]);
  const [adminGroups, setAdminGroups] = useState([]);
  const { token } = useContext(AuthContext); // Utilisez le contexte pour obtenir le token

  useEffect(() => {
    fetch('https://tpbackendhippoclem.osc-fr1.scalingo.io/api/groupsmember', {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => setUserGroups(data.data));

    fetch('https://tpbackendhippoclem.osc-fr1.scalingo.io/api/mygroups', {
      headers: {
        'x-access-token': `${token}` // Passez le token dans les headers
      }
    })
      .then(response => response.json())
      .then(data => setAdminGroups(data.data));
  }, [token]); // Ajoutez token comme dépendance pour que useEffect se déclenche à nouveau lorsque le token change

  const handleNewGroupCreate = (name) => {
    fetch('https://tpbackendhippoclem.osc-fr1.scalingo.io/api/mygroups', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-access-token': `${token}`
      },
      body: JSON.stringify({ name })
    })
      .then(response => response.json())
      .then(data => {
        setAdminGroups([...adminGroups, data]);
      });
  };

  console.log(userGroups);
  console.log(adminGroups);

  return (
    <>
      <fieldset>
        <legend>Mes groupes</legend>
        <h4>Ceux dont je suis membre</h4>
        <GroupList groups={userGroups} />
        <hr />
        <h4>Ceux dont je suis admin</h4>
        <GroupList groups={adminGroups} />
        <CreateGroup onGroupCreate={handleNewGroupCreate} />
        </fieldset>
    </>
  );
}