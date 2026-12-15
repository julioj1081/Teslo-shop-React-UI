import { tesloApi } from "@/api/tesloApi";
import { toast } from "sonner";
import type { AuthResponse } from "../interfaces/auth.response";

export const checkAuthAction = async (): Promise<AuthResponse> => {
    const token = localStorage.getItem('token');
    if(!token){
        toast.error('No token found');
        throw new Error('Token expired not is valid');
    }

    try{
        const { data } = await tesloApi.get<AuthResponse>("/auth/check-status");
        localStorage.setItem("token", data.token);
        return data;
    }
    catch(e){
        localStorage.removeItem('token');
        throw new Error('Token expired not is valid');
    }
}