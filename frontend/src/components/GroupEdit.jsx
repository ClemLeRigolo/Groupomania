// GroupEdit.jsx
import { useState, useEffect, useContext } from 'react';
import { MemberAdd } from './MemberAdd';
import { MemberList } from './MemberList';
import { AuthContext } from './AuthContext';

export function GroupEdit({ group }) {
  const [users, setUsers] = useState([]);
  const [members, setMembers] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetch(`https://tpbackendhippoclem.osc-fr1.scalingo.io/api/mygroups/${group.id}`, {
      headers: {
        'x-access-token': `${token}`
      }
    })
      .then(response => response.json())
      .then(data => {
        setMembers(data.data ? data.data : []);
        const tempMembers = data.data ? data.data : [];
        fetch('https://tpbackendhippoclem.osc-fr1.scalingo.io/api/users', {
            headers: {
                'x-access-token': `${token}`
            }
            })
            .then(response => response.json())
            .then(data => {
                // Filter out the members from the users list
                data = data.data;
                const filteredUsers = data.filter(user => !tempMembers.find(member => member.id === user.id));
                setUsers(filteredUsers);
            });
            });
  }, [group, token]);

  const handleMembersChange = (member) => {
    fetch(`https://tpbackendhippoclem.osc-fr1.scalingo.io/api/mygroups/${group.id}/${member.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-access-token': `${token}`
      },
    })
      .then(response => response.json())
      .then(() => {
        setMembers([...members, member]);
        const updatedUsers = users.filter(u => u.id !== member.id);
        setUsers(updatedUsers);
    });
  }

  const handleMemberDelete = (member) => {
    fetch(`https://tpbackendhippoclem.osc-fr1.scalingo.io/api/mygroups/${group.id}/${member.id}`, {
      method: 'DELETE',
      headers: {
        'x-access-token': `${token}`
      }
    })
      .then(() => {
        const updatedMembers = members.filter(m => m.id !== member.id);
        setMembers(updatedMembers);
        setUsers([...users, member]);
      });
  }

  console.log("members",members);
    console.log("users",users);

  return (
    <fieldset>
      <legend>{'Administration '}<span>{group.name}</span></legend>
      <MemberAdd users={users} onMemberAdd={handleMembersChange} />
      <hr />
      <h4>Liste des membres</h4>
      <hr />
      <MemberList members={members} onMemberDelete={handleMemberDelete} />
    </fieldset>
  );
}