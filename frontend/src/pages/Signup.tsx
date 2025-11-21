import React from 'react';
import { useForm } from 'react-hook-form';
import API from '../api';
import useAuth from '../stores/useAuth';
export default function Signup(){
    const { register, handleSubmit } = useForm();
    const setToken = useAuth(state=>state.setToken);
    const onSubmit = async (data:any)=>{
        const res = await API.post('/auth/signup', data);
        setToken(res.data.token);
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid',gap:8,maxWidth:400}}>
            <h3>Signup</h3>
            <input {...register('email')} placeholder='Email' />
            <input {...register('password')} placeholder='Password' />
            <button type='submit'>Signup</button>
        </form>
    );
}
