import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Todos from './pages/Todos';
import useAuth from './stores/useAuth';
export default function App(){
    const { token, logout } = useAuth();
    const nav = useNavigate();
    return (
        <div style={{maxWidth:800, margin:'20px auto', fontFamily:'Arial'}}>
            <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h2>Todo App</h2>
                <nav>
                    <Link to='/' style={{marginRight:10}}>Home</Link>
                    {!token ? <><Link to='/signup' style={{marginRight:10}}>Signup</Link><Link to='/login'>Login</Link></> :
                    <button onClick={()=>{ logout(); nav('/login'); }}>Logout</button>}
                </nav>
            </header>
            <Routes>
                <Route path='/' element={<Todos/>} />
                <Route path='/signup' element={<Signup/>} />
                <Route path='/login' element={<Login/>} />
            </Routes>
        </div>
    );
}
