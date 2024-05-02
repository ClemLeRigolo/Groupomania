export function MemberList({ members }) {
    return (
      <ul>
        {members && members.map(member => (
          <li key={member.id}>{member.name}</li>
        ))}
      </ul>
    );
  }