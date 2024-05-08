import { useState, useEffect, useContext, useCallback, useRef  } from 'react';
import { AuthContext } from '../components/AuthContext';
import '../style/chat.css';
import { formatTimestamp } from '../utils/helpers.js';
import { API_URL } from '../config';
import io from 'socket.io-client';
let socket;
import { IoSend } from "react-icons/io5";

export function GroupChat({ group }) {

    const [messages, setMessages] = useState([]);
    const { token, mail } = useContext(AuthContext);
    const [newMessage, setNewMessage] = useState('');

    const messagesEndRef = useRef(null);

    const fetchMessages = useCallback(() => {
        fetch(`${API_URL}/api/messages/${group.id}`, {
            headers: {
                'x-access-token': `${token}`
            }
        })
        .then(response => response.json())
        .then(data => {
            setMessages(data.data ? data.data : []);
            setTimeout(() => {
                scrollMessages();
              }, 10);
        });
    }, [group.id, token]);

    const scrollMessages = () => {
        if (messagesEndRef.current)
            messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
    
    useEffect(() => {
        fetchMessages();

        // Ancienne méthode pour rafraîchir les messages
        // const interval = setInterval(fetchMessages, 5000);

        // return () => clearInterval(interval);

        socket = io(API_URL);

        socket.on('new message', (data) => {
            console.log('New message', data);
            if (data.groupId === group.id && data.user !== mail){
                fetchMessages();
            }
    
        });

        return () => {
            socket.disconnect();
          };
    }, [group,fetchMessages, mail]);

    const handleKeyDown = (event) => {
        if (event.keyCode === 13) {
          event.preventDefault(); // Empêche le comportement par défaut de la touche "Entrée" (par exemple, soumettre le formulaire)
          if(newMessage === '') return;
          handleNewMessage();
        }
      };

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
                },
                createdAt: new Date()
            }
            setMessages([...messages, messageToAdd]);
            setNewMessage('');

            socket.emit('Message sent', {
                user: mail,
                groupId: group.id
            });

            setTimeout(() => {
                scrollMessages();
              }, 10);

        });
    }
    
    return (
        // <div className='group-messaging'>
            <fieldset className='chat-container'>
                <legend>{'Discussion sur le groupe '}<span>{group.name}</span></legend>
                <ul id="chat" ref={messagesEndRef}>
                    {messages.map((message, index) => (
                        <li key={index} className={message.user.email === mail ? 'my-message' : 'other-message'} >
                                <span className='message-author'>{message.user.email !== mail && message.user.name.split(' ')[0]}</span>
                                <span className='message-content'>{message.content}</span>
                                <span className='message-date'>{formatTimestamp(message.createdAt)}</span>
                        </li>
                    ))}
                </ul>
                <div className="form_container">
                    <form className="form">
                        <input id="message" type="text" className="form__field" placeholder="Envoyer un message" 
                            value={newMessage} 
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={handleKeyDown}/>
                        <button type="button" onClick={handleNewMessage} className="btn btn--primary btn--inside uppercase"><IoSend /></button>
                    </form>
                </div>
            </fieldset>
            // {/* <fieldset className='users-container'>
            //     <legend>Membres du groupe</legend>
            //     <ul>
            //         {console.log(group)
            //          {group.users.map((user, index) => (
            //             <li key={index}>{user.email}</li>
            //         ))} }
            //     </ul>
            // </fieldset> */}
        /* </div> */

    );
    }