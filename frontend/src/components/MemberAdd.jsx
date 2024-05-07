import { useState } from 'react';
import { FaPlus } from "react-icons/fa";
import { API_URL } from '../config';
import io from 'socket.io-client';
const socket = io(API_URL);

export function MemberAdd({ users, onMemberAdd }) {
  const [selectedUser, setSelectedUser] = useState('');

  const handleUserChange = (event) => {
    setSelectedUser(event.target.value);
  };

  const handleAddClick = () => {
    const userToAdd = users.find(user => user.id == selectedUser);
    onMemberAdd(userToAdd);
    setSelectedUser('');
    socket.emit('group member changed', {
      user: userToAdd,
    });
  };

  return (
    <div className='add-member-div'>
      <select id="memberAdd" value={selectedUser} onChange={handleUserChange}>
        <option value="">Select user</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>{user.email}</option>
        ))}
      </select>
      <button onClick={handleAddClick} className='member-add'>Ajouter <FaPlus /></button>
    </div>
  );
}
