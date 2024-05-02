export function GroupItem({ group, onEdit }) {
    return <li onClick={() => onEdit(group)}>{group.name}</li>;
  }