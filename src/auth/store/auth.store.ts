//npm install zustand
import type { User } from '@/interfaces/user.interface'
import { create } from 'zustand'
import { LoginAction, RegisterAction } from '../actions/login.action'
import { checkAuthAction } from '../actions/check-auth.action'

type AuthStatus = 'authenticated' | 'not-autheenticated' | 'checking'

export type AuthState = {
  //Property y al inicio null
  user: User | null,
  token: string | null
  //Getter
  authStatus: AuthStatus,
  isAdmin: () => boolean,
  //Actions
  register: (email: string, password: string, fullName: string) => Promise<boolean>,
  login: (email: string, password: string) => Promise<boolean>,
  logout: () => void,
  checkAuthStatus: () => Promise<boolean>
}

export const useAuthStore = create<AuthState>()((set, get) => ({
    user: null,
    token: null,
    register: async(email: string, password: string, fullName: string) =>{
        try{
            const data = await RegisterAction({email: email, password: password, fullName: fullName});
            localStorage.setItem('token', data.token);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            return true;
        }
        catch(e){
            localStorage.removeItem('token');
            set({user: null, token: null, authStatus: 'not-autheenticated'});
            return false;
        }
    },
    login: async(email: string, password: string) => {
        try{
            const data = await LoginAction({email: email, password: password});
            localStorage.setItem('token', data.token);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            return true;
        }
        catch(e){
            localStorage.removeItem('token');
            set({user: null, token: null, authStatus: 'not-autheenticated'});
            return false;
        }
    },
    authStatus: 'checking',
    isAdmin: () => {
        const roles = get().user?.roles || [];
        return roles.includes('admin');
    },
    logout: () => {
        localStorage.removeItem('token');
        set({user: null, token: null, authStatus: 'not-autheenticated'});
    },
    checkAuthStatus: async () => {
        try{
            const {user, token} = await checkAuthAction();
            set({user: user, token: token, authStatus: 'authenticated'});
            localStorage.setItem('token', token);
            return true;
        }catch(e){
            localStorage.removeItem('token');
            set({user: null, token: null, authStatus: 'not-autheenticated'});
            throw new Error('Error en checkAuthStatus');
        }
        return false;
    }
}))