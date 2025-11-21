import React, { useState } from 'react';
import API from '../api';
import useAuth from '../stores/useAuth';
export default function Todos(){
    const token = useAuth(state=>state.token);
    const [list,setList] = useState<any[]>([]);
    const [title,setTitle] = useState('');
    const authHeader = token ? { headers: { Authorization: 'Bearer '+token } } : {};
    async function fetchList(){ if(!token) return; const res = await API.get('/todos', authHeader); setList(res.data); }
    React.useEffect(()=>{ fetchList(); },[token]);
    const add = async ()=>{ if(!title) return; await API.post('/todos',{ title }, authHeader); setTitle(''); fetchList(); };
    const toggle = async (id:string, completed:boolean)=>{ await API.put('/todos/'+id, { completed: !completed }, authHeader); fetchList(); };
    const del = async (id:string)=>{ await API.delete('/todos/'+id, authHeader); fetchList(); };
    return (
        <div>
            <h3>Todos</h3>
            {!token && <p>Please login to manage todos.</p>}
            {token && <>
                <div style={{display:'flex',gap:8}}>
                    <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='New todo' />
                    <button onClick={add}>Add</button>
                    <button onClick={fetchList}>Refresh</button>
                </div>
                <ul>
                    {list.map(t=>(
                        <li key={t._id} style={{display:'flex',gap:8,alignItems:'center'}}>
                            <input type='checkbox' checked={t.completed} onChange={()=>toggle(t._id, t.completed)} />
                            <span style={{textDecoration: t.completed?'line-through':'none'}}>{t.title}</span>
                            <button onClick={()=>del(t._id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </>}
        </div>
    );
}
