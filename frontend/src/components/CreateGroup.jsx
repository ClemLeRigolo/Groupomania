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
    <form className='create-group-form' onSubmit={handleNewGroupSubmit}>
      <input className='create-group-input' type="text" id="groupName" value={newGroupName} onChange={handleNewGroupChange} placeholder="Nom du nouveau groupe" />
      <button className='create-group-button' type="submit">Créer</button>
    </form>
  );
}