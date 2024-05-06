import { GroupItem } from './GroupItem';

export function GroupList({ groups, onEdit, moderate }) {
  return (
    <ul>
      {groups.map(group => <GroupItem key={group.id} group={group} onEdit={onEdit} moderate={moderate} />)}
    </ul>
  );
}