import { useState, useEffect, useContext, useCallback } from 'react';
import { MemberAdd } from './MemberAdd';
import { MemberList } from './MemberList';
import { AuthContext } from './AuthContext';
import { API_URL } from '../config';
import io from 'socket.io-client';
let socket;

export function GroupEdit({ group, handleGroupDelete }) {
  const [users, setUsers] = useState([]);
  const [members, setMembers] = useState([]);
  const { token } = useContext(AuthContext);

  const fetchUsers = useCallback(() => {
    fetch(`${API_URL}/api/mygroups/${group.id}`, {
      headers: {
        'x-access-token': `${token}`
      }
    })
      .then(response => response.json())
      .then(data => {
        setMembers(data.data ? data.data : []);
        const tempMembers = data.data ? data.data : [];
        fetch(`${API_URL}/api/users`, {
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
  }, [token, group.id]);

  useEffect(() => {
    fetchUsers();

    socket = io(API_URL);

    socket.on('new member list', (data) => {
      console.log('New member list', data);
      if (data.groupId === group.id) {
        fetchUsers();
      }
    }
    );

    return () => {
      socket.disconnect();
    };
  }, [group, token, fetchUsers]);

  const handleMembersChange = (member) => {
    fetch(`${API_URL}/api/mygroups/${group.id}/${member.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-access-token': `${token}`
      },
    })
      .then(response => response.json())
      .then(() => {
        socket.emit('members change', { groupId: group.id, member: member});
        setMembers([...members, member]);
        const updatedUsers = users.filter(u => u.id !== member.id);
        setUsers(updatedUsers);
    });
  }

  const handleMemberDelete = (member) => {
    fetch(`${API_URL}/api/mygroups/${group.id}/${member.id}`, {
      method: 'DELETE',
      headers: {
        'x-access-token': `${token}`
      }
    })
      .then(() => {
        socket.emit('members change', { groupId: group.id, member: member});
        const updatedMembers = members.filter(m => m.id !== member.id);
        setMembers(updatedMembers);
        setUsers([...users, member]);
      });
  }

  return (
    <fieldset className='edit-container'>
      <legend>{'Administration '}<span>{group.name}</span></legend>
      <MemberAdd group={group.id} users={users} onMemberAdd={handleMembersChange} />
      <h4>Liste des membres</h4>
      <MemberList members={members} onMemberDelete={handleMemberDelete} />
      <div className='group-actions'>
      <button className='delete-group' onClick={() => handleGroupDelete(group)} >Supprimer le groupe</button>
      </div>
    </fieldset>
  );
}