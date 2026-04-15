import React, {useState} from 'react';
import axios from 'axios';

const login =()=>{
    const [username,setUsername]=useState('');
    const [password,setPassword]=useState('');

    const handleLogin = async ()=>{
        const res = await axios.post('http://localhost:5000/api/auth/login',{username,password});
        localStorage.setItem('token',res.data.token);
        window.location.href = '/dashBoard';

    };
    const handlRegister = async ()=>{
        await axios.post('http://localhost:5000/auth/register',{username,password});
        alert('register successefully');
    };
}