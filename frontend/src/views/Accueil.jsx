import { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { MyGroups } from './MyGroups';

export function Accueil() {
  const { user } = useContext(AuthContext);
  console.log(user);
  return (
    <div>
      <MyGroups />
    </div>
  );
}