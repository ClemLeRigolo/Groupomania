import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { API_URL } from '../config';

export function GroupChat({ group }) {
    const [messages, setMessages] = useState([]);
    const { token, mail } = useContext(AuthContext);
    
    useEffect(() => {
        fetch(`${API_URL}/api/messages/${group.id}`, {
            headers: {
                'x-access-token': `${token}`
            }
        })
        .then(response => response.json())
        .then(data => {
            setMessages(data.data ? data.data : []);
        });
    }, [group, token]);

    console.log(messages);
    
    return (
        <fieldset>
            <legend>{'Discussion sur le groupe '}<span>{group.name}</span></legend>
            <ul id="chat">
                {messages.map((message, index) => (
                    <li key={index} className={message.user.email === mail ? 'my-message' : 'other-message'} ><span>{message.content}</span>{message.user.email !== mail && message.user.name}</li>
                ))}
            </ul>
        </fieldset>
    );
    }