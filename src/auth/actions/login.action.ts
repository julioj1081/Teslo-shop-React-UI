import { tesloApi } from "@/api/tesloApi";
import type { AuthResponse } from "../interfaces/auth.response";

export interface props {
    email: string,
    password: string,
    fullName?: string
}
export const LoginAction = async (options: props): Promise<AuthResponse> =>  {
    try{

        const {email, password} = options;
        const {data} = await tesloApi.post<AuthResponse>('/auth/login', {
            email: email,
            password: password
        });
        return data;
    }catch(e){
        throw e;
    }
}

export const RegisterAction = async(options: props): Promise<AuthResponse> => {
    try{
        const {email, password, fullName} = options;
        const {data} = await tesloApi.post<AuthResponse>('/auth/register', {
            email: email,
            password: password,
            fullName: fullName
        });
        return data;
    }
    catch(e){
        throw e;
    }
}