import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios';
function App() {
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    gender: ""
  });
  const [users, setUsers] = useState([]);
  const setNewUserDetails = (e) => {
    const { name, value } = e.target;
    setNewUser({
      ...newUser,
      [name]: value
    });
  };

  const form_handler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/users', newUser);
      console.log(response.data);
      setUsers([...users, newUser]);
    } catch (error) {
      console.error('Error creating user:', error);
    }
  }
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/users');
        setUsers(response.data);
        console.log("Use Effect Activated!")
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <div>
        <h1>Create New User</h1>
        <div>
          <form>
            <input type="text" placeholder="Username" onChange={setNewUserDetails} name='username' /><br />
            <input type="email" placeholder="Email" onChange={setNewUserDetails} name='email' /><br />
            <input type="password" placeholder="Password" onChange={setNewUserDetails} name='password' /><br />
            <div>
              <label>Male</label>
              <input type='radio' value="male" name='gender' onChange={setNewUserDetails} />
              <label>Fe-Male</label>
              <input type='radio' value="female" name='gender' onChange={setNewUserDetails} />
            </div>
            <button type="submit" onClick={form_handler}>Create User</button>
          </form>
        </div>
        <div>
          {
            users.length > 0 ?
              users.map((user, index) => (
                <div key={index} style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
                  <p>Username: {user.username}</p>
                  <p>Email: {user.email}</p>
                  <p>Gender : {user.gender}</p>
                </div>
              )) : <p>No users found.</p>
          }
        </div>
      </div>
    </>
  )
}

export default App
