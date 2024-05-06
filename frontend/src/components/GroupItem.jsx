import { FaUserGroup } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";

export function GroupItem({ group, onEdit, moderate }) {
    return <li onClick={() => onEdit(group)}>{moderate ? <FaEdit /> : <FaUserGroup />} {group.name}</li>;
  }