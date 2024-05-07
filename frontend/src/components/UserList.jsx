import { useState, useEffect, useContext, useCallback, useRef  } from 'react';
import { AuthContext } from '../components/AuthContext';
import '../style/chat.css';
import { API_URL } from '../config';
import io from 'socket.io-client';
const socket = io(API_URL);
import { FaRegCircle } from "react-icons/fa6";
import { FaCircle } from "react-icons/fa";

export function UserList({ group }) {

    const [messages, setMessages] = useState([]);
    const { token, mail } = useContext(AuthContext);
    const [newMessage, setNewMessage] = useState('');
    const [members, setMembers] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/api/mygroups/${group.id}`, {
          headers: {
            'x-access-token': `${token}`
          }
        })
          .then(response => response.json())
          .then(data => {
            setMembers(data.data ? data.data : []);
            const tempMembers = data.data ? data.data : [];
            fetch(`${API_URL}/api/users`, {
                headers: {
                    'x-access-token': `${token}`
                }
                })
                .then(response => response.json())
                .then(data => {
                    // Filter out the members from the users list
                    data = data.data;
                    const filteredUsers = data.filter(user => !tempMembers.find(member => member.id === user.id));
                    setUsers(filteredUsers);
                });
                });
      }, [group, token]);
    
    return (
        <fieldset className='users-container'>
            <legend>Membres du groupe</legend>
            <ul className='users-list'>
            {members && members.map(member => (
                <li className='user-presence' key={member.id}>
                    <span><FaRegCircle /></span>
                    <span>{member.name}</span>
                </li>
                ))}
                {members.length === 0 && <span>Aucun membre</span>}
            </ul>
        </fieldset> 
    );
    }