import { GroupItem } from './GroupItem';

export function GroupList({ groups }) {
  return (
    <ul>
      {groups.map(group => <GroupItem key={group.id} group={group} />)}
    </ul>
  );
}