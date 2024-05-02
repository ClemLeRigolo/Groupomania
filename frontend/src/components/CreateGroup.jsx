// CreateGroup.jsx
import { useState } from 'react';

export function CreateGroup({ onGroupCreate }) {
  const [newGroupName, setNewGroupName] = useState('');

  const handleNewGroupChange = (event) => {
    setNewGroupName(event.target.value);
  };

  const handleNewGroupSubmit = (event) => {
    event.preventDefault();
    onGroupCreate(newGroupName);
    setNewGroupName('');
  };

  return (
    <form onSubmit={handleNewGroupSubmit}>
      <input type="text" value={newGroupName} onChange={handleNewGroupChange} placeholder="Nom du nouveau groupe" />
      <button type="submit">Créer</button>
    </form>
  );
}

/* global PropTypes */

// eslint props validation
CreateGroup.propTypes = {
  onGroupCreate: PropTypes.func.isRequired,
};