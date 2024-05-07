import { useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { API_URL } from '../config';
import Modal from 'react-modal';
import '../style/adminPage.css';
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

export function AdminPage() {
    const { token } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
    useEffect(() => {
        const checkScreenSize = () => {
          setIsSmallScreen(window.innerWidth < 768);
        };
      
        window.addEventListener('resize', checkScreenSize);
      
        return () => window.removeEventListener('resize', checkScreenSize);
      }, []);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        isAdmin: false,
    });
    const [initialFormData, setInitialFormData] = useState({
        name: '',
        email: '',
        password: '',
        isAdmin: false,
      });
      
      const handleChange = (event) => {
        console.log(event.target.name, event.target.value);
        console.log(formData[event.target.name]);
        setFormData({
          ...formData,
          [event.target.name]: event.target.value == 'true' ? true : event.target.value == 'false' ? false : event.target.value,
        });
      };

      const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);

        // Créer un nouvel objet pour stocker les champs modifiés
        let updatedFields = {};

        // Pour chaque champ dans formData, vérifier si la valeur a été modifiée
        for (let field in formData) {
            if (formData[field] !== initialFormData[field]) {
            updatedFields[field] = formData[field];
            }
        }

        // Si le mot de passe est vide, le supprimer de updatedFields
        if (updatedFields.password === '') {
            delete updatedFields.password;
        }

        console.log(updatedFields);
        fetch(`${API_URL}/api/users/${editingUser}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'x-access-token': `${token}`
            },
            body: JSON.stringify(updatedFields)
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);
                // update user in users
                // const updatedUsers = users.map(user => {
                //     if (user.id === editingUser) {
                //         return formData;
                //     }
                //     return user;
                // });
                // setUsers(updatedUsers);
                setIsEditing(false);
            });
      };

    useEffect(() => {
        fetch(`${API_URL}/api/users`, {
            headers: {
                'x-access-token': `${token}`
            }
        })
            .then(response => response.json())
            .then(data => setUsers(data.data));
    }
    , [token, isEditing]);

    const handleUpdate = (id) => {
        setEditingUser(id);
        const user = users.find(user => user.id === id);
        setFormData({
            name: user.name,
            email: user.email,
            password: '',
            isAdmin: user.isAdmin
        });
        setInitialFormData({
            name: user.name,
            email: user.email,
            password: '',
            isAdmin: user.isAdmin,
        });
        setIsEditing(true);
    }

    const handleDelete = (id) => {
        fetch(`${API_URL}/api/users/${id}`, {
            method: 'DELETE',
            headers: {
                'x-access-token': `${token}`
            }
        })
            .then((response => {
                response.json();
                //delete user from users
                setUsers(users.filter(user => user.id !== id));
            }))
    }

    return (
      <fieldset className='admin-container'>
        <legend>Administration</legend>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Email</th>
              <th>Admin</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
                <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td className='case-admin'>{user.isAdmin ? 'Yes' : 'No'}</td>
                <td className='button-case'>
                    <button className='update-btn' onClick={() => handleUpdate(user.id)}>
                        <FaEdit /> {isSmallScreen ? '' : 'Modifier'}
                    </button>
                </td>
                <td className='button-case'>
                    <button className='delete-btn' onClick={() => handleDelete(user.id)}>
                        <MdDelete /> {isSmallScreen ? '' : 'Supprimer'}
                    </button>
                </td>
                </tr>
            ))}
          </tbody>
        </table>
        <Modal 
            isOpen={isEditing} 
            onRequestClose={() => setIsEditing(false)}
            className={'modal'}
            overlayClassName="overlay"
        >
            <h2>{'Modifier l\'utilisateur'} {initialFormData.name}</h2>
            {/* ... formulaire pour éditer l'utilisateur ... */}
            <form className='edit-user' onSubmit={handleSubmit}>
                <label>
                Nom:
                <input type="text" name="name" value={formData.name} onChange={handleChange} />
                </label>
                <label>
                Email:
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </label>
                <label>
                Mot de passe:
                <input type="password" name="password" value={formData.password} onChange={handleChange} />
                </label>
                <label>
                Administrateur:
                <select name="isAdmin" value={formData.isAdmin} onChange={handleChange}>
                    <option value={false}>Non</option>
                    <option value={true}>Oui</option>
                </select>
                </label>
                <button className='update-btn' type="submit"><FaEdit /> Modifier</button>
            </form>
        </Modal>
      </fieldset>
    );
}