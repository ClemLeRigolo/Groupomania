export function MemberList({ members, onMemberDelete }) {
    return (
      <ul id="memberList">
        {members && members.map(member => (
          <li key={member.id}>{member.email} <button onClick={() => onMemberDelete(member)}>Supprimer</button></li>
        ))}
        {members.length === 0 && <span>Aucun membre</span>}
      </ul>
    );
  }
