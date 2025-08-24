import {create} from "zustand";
import {axiosInstance} from "../lib/axios.js"

export const useAuthStore = create((set) => ({
    authUser: null,
    isSigningUp: false,
    isLogingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    checkAuth: async () => {
        try{
            const res = await axiosInstance.get("/auth/check");
            set({authUser: res.data});
        } catch(error){
            set({authUser: null});
            console.error("Error checking authentication: ", error.message);
        } finally{
            set({isCheckingAuth: false});
        }
    },

    signup: async (data) => {
        set({isSigningUp: true});
        try{

        } catch(error){

        } finally{
            set({isSigningUp: false});
        }
    }
}))