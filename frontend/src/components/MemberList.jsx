export function MemberList({ members }) {
    return (
      <ul>
        {members && members.map(member => (
          <li key={member.id}>{member.name}</li>
        ))}
      </ul>
    );
  }

/* global PropTypes */

// eslint props validation
MemberList.propTypes = {
  members: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
  })).isRequired,
};