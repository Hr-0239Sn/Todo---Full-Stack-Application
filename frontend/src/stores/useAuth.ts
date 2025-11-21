import create from 'zustand';
interface State { token: string | null; setToken: (t: string|null)=>void; logout: ()=>void; }
const useAuth = create<State>((set)=>({
    token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
    setToken: (t)=> set(()=>{ if(t) localStorage.setItem('token', t); else localStorage.removeItem('token'); return { token: t }; }),
    logout: ()=> set(()=>{ localStorage.removeItem('token'); return { token: null }; })
}));
export default useAuth;
