import React, {useState} from 'react';
import axios from 'axios';

const Login =()=>{
    const [username,setUsername]=useState('');
    const [password,setPassword]=useState('');

    const handleLogin = async ()=>{
        const res = await axios.post('http://localhost:3000/api/auth/login',{username,password});
        localStorage.setItem('token',res.data.token);
        window.location.href = '/dashboard';

    };
    const handleRegister = async ()=>{
        await axios.post('http://localhost:3000/api/auth/register',{username,password});
        alert('register successfully');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto' }}>
            <h2 style={{ marginBottom: '20px' }}>Login</h2>
            <div style={{ marginBottom: '10px' }}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <button onClick={handleLogin} style={{ padding: '10px 20px', marginRight: '10px' }}>Login</button>
                <button onClick={handleRegister} style={{ padding: '10px 20px' }}>Register</button>
            </div>
        </div>
    );
};

export default Login;