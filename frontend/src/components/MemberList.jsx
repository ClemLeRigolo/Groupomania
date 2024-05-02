export function MemberList({ members, onMemberDelete }) {
    return (
      <ul>
        {members && members.map(member => (
          <li key={member.id}>{member.email} <button onClick={() => onMemberDelete(member)}>Supprimer</button></li>
        ))}
      </ul>
    );
  }
