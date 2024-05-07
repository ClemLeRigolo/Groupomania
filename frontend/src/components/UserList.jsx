import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import '../style/chat.css';
import { API_URL } from '../config';
import io from 'socket.io-client';
let socket;
import { FaRegCircle } from "react-icons/fa6";
import { FaCircle } from "react-icons/fa";

export function UserList({ group, connectedUsers }) {

    const { token } = useContext(AuthContext);
    const [members, setMembers] = useState([]);
    const [connectedUsersState, setConnectedUsersState] = useState(connectedUsers);


    useEffect(() => {
        console.log('Connected users:', connectedUsers);
        socket = io(API_URL);

        socket.on('connected users changed', (data) => {
            console.log('Liste connectés changée, nouvelle liste:');
            console.log(data);
            setConnectedUsersState(data);
        });

        fetch(`${API_URL}/api/mygroups/${group.id}`, {
          headers: {
            'x-access-token': `${token}`
          }
        })
          .then(response => response.json())
          .then(data => {
            setMembers(data.data ? data.data : []);
            });
        return () => {
            socket.disconnect();
        };
      }, [group, connectedUsers, token]);
    
    return (
        <fieldset className='users-container'>
            <legend>Membres du groupe</legend>
            <ul className='users-list'>
            {members && members.map(member => (
                <li className='user-presence' key={member.id}>
                    {connectedUsersState.includes(member.email) ? <FaCircle style={{ color: 'green' }}/> : <FaRegCircle />}
                    <span>{member.name}</span>
                </li>
                ))}
                {members.length === 0 && <span>Aucun membre</span>}
            </ul>
        </fieldset> 
    );
    }