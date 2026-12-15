import axios from 'axios'

export const tesloApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

//Interceptores para validar el token en check-auth.action.ts
//Esto es para un middleware
tesloApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
