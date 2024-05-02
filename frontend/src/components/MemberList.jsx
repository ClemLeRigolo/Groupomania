export function MemberList({ members, onMemberDelete }) {
    return (
      <ul id="memberList">
        {members && members.map(member => (
          <li key={member.id}>{member.email} <button onClick={() => onMemberDelete(member)}>Supprimer</button></li>
        ))}
      </ul>
    );
  }
