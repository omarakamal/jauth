// src/components/SignInForm/SignInForm.jsx

import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router';



const SignIn = ({setUser}) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (evt) => {
    setMessage('');
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

//   what this should do
// 1. send a POST request /auth/sign-in
// 2. add the token to the localStorage so we can send it on all requests
// 3. set the user in the app.jsx to the user from the payload of the token
// 4. redirect to the user dashboard
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    try {
      // This function doesn't exist yet, but we'll create it soon.
      // It will cause an error right now
      const token = await axios.post(`${import.meta.env.VITE_BACK_END_SERVER_URL}/auth/sign-in`,formData)
      console.log(token.data)
      const userInfo =  JSON.parse(atob(token.data.token.split('.')[1])).payload;

      localStorage.setItem('token',token.data.token)
      setUser(userInfo)
      console.log('token: ' , token.data)
      console.log('user Info: ' , userInfo)


      navigate('/');
    } catch (err) {
        console.log(err)
      setMessage(err.message);
    }
  };

  return (
    <main>
      <h1>Sign In</h1>
      <p>{message}</p>
      <form autoComplete='off' onSubmit={handleSubmit}>
        <div>
          <label htmlFor='email'>Username:</label>
          <input
            type='text'
            autoComplete='off'
            id='username'
            value={formData.username}
            name='username'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button>Sign In</button>
          <button onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </main>
  );
};

export default SignIn;

