export function MemberList({ members, onMemberDelete }) {
    return (
      <ul id="memberList" className="member-list">
        {members && members.map(member => (
          <li key={member.id}><p>{member.email}</p><button className="delete-member" onClick={() => onMemberDelete(member)}>Supprimer</button></li>
        ))}
        {members.length === 0 && <span>Aucun membre</span>}
      </ul>
    );
  }
