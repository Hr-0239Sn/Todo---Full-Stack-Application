import React from 'react';
import { useForm } from 'react-hook-form';
import API from '../api';
import useAuth from '../stores/useAuth';
import { useNavigate } from 'react-router-dom';
export default function Login(){
    const { register, handleSubmit } = useForm();
    const setToken = useAuth(state=>state.setToken);
    const nav = useNavigate();
    const onSubmit = async (data:any)=>{
        const res = await API.post('/auth/login', data);
        setToken(res.data.token);
        nav('/');
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid',gap:8,maxWidth:400}}>
            <h3>Login</h3>
            <input {...register('email')} placeholder='Email' />
            <input {...register('password')} placeholder='Password' />
            <button type='submit'>Login</button>
        </form>
    );
}
