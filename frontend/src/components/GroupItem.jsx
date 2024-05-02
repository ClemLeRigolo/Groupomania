export function GroupItem({ group, onEdit }) {
    return <li onClick={() => onEdit(group)}>{group.name}</li>;
  }

/* global PropTypes */

// eslint props validation
GroupItem.propTypes = {
  group: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
};