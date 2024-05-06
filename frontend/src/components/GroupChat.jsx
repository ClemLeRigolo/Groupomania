import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { API_URL } from '../config';
import '../style/chat.css';
import { formatTimestamp } from '../utils/helpers.js';


export function GroupChat({ group }) {
    const [messages, setMessages] = useState([]);
    const { token, mail } = useContext(AuthContext);
    const [newMessage, setNewMessage] = useState('');
    
    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 5000);

        return () => clearInterval(interval);
    }, [group]);

    const fetchMessages = () => {
        fetch(`${API_URL}/api/messages/${group.id}`, {
            headers: {
                'x-access-token': `${token}`
            }
        })
        .then(response => response.json())
        .then(data => {
            setMessages(data.data ? data.data : []);
        });
    }

    const handleNewMessage = () => {
        fetch(`${API_URL}/api/messages/${group.id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-access-token': `${token}`
            },
            body: JSON.stringify({ content: newMessage })
        })
        .then(response => response.json())
        .then(() => {
            const messageToAdd = {
                content: newMessage,
                user: {
                    email: mail
                }
            }
            setMessages([...messages, messageToAdd]);
            setNewMessage('');
        });
    }
    
    return (
        <fieldset className='chat-container'>
            <legend>{'Discussion sur le groupe '}<span>{group.name}</span></legend>
            <ul id="chat">
                {messages.map((message, index) => (
                    <li key={index} className={message.user.email === mail ? 'my-message' : 'other-message'} >
                            <span className='message-author'>{message.user.email !== mail && message.user.name.split(' ')[0]}</span>
                            <span className='message-content'>{message.content}</span>
                            <span className='message-date'>{formatTimestamp(message.createdAt)}</span>
                    </li>
                ))}
            </ul>
            <input id="message" type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
            <button onClick={handleNewMessage}>Envoyer</button>
        </fieldset>
    );
    }