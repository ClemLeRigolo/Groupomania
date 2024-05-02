import { useState } from 'react';

export function MemberAdd({ users, onMemberAdd }) {
  const [selectedUser, setSelectedUser] = useState('');

  const handleUserChange = (event) => {
    setSelectedUser(event.target.value);
  };

  const handleAddClick = () => {
    const userToAdd = users.find(user => user.id == selectedUser);
    onMemberAdd(userToAdd);
    setSelectedUser('');
  };

  return (
    <div>
      <select value={selectedUser} onChange={handleUserChange}>
        <option value="">Select user</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>{user.name}</option>
        ))}
      </select>
      <button onClick={handleAddClick}>Add member</button>
    </div>
  );
}

/* global PropTypes */

// eslint props validation
MemberAdd.propTypes = {
  users: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
  })).isRequired,
  onMemberAdd: PropTypes.func.isRequired,
};