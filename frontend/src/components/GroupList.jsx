import { GroupItem } from './GroupItem';

export function GroupList({ groups, onEdit }) {
  return (
    <ul>
      {groups.map(group => <GroupItem key={group.id} group={group} onEdit={onEdit} />)}
    </ul>
  );
}

/* global PropTypes */

// eslint props validation
GroupList.propTypes = {
  groups: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
  })).isRequired,
  onEdit: PropTypes.func.isRequired,
};