import { FaUser } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

export function MemberList({ members, onMemberDelete }) {
    return (
      <ul id="memberList" className="member-list">
        {members && members.map(member => (
          <li key={member.id}><p><FaUser /> {member.email}</p><button className="delete-member" onClick={() => onMemberDelete(member)}>Supprimer <MdDelete /></button></li>
        ))}
        {members.length === 0 && <span>Aucun membre</span>}
      </ul>
    );
  }
