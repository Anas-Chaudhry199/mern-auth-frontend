import { useEffect, useState } from "react";
import React  from 'react'
import { createContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext()

export const AppContextProvider = (props) =>{
    axios.defaults.withCredentials = true;
    
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [isLoggedin, setIsLoggedin] = useState(false);//user logined hn ya ni intail hum nah false rekha hn
    const [userData, setUserData] = useState(false);//is ma user ka data aya ga 
    const [isLoading, setIsLoading] = useState(false);

    const getAuthState = async () => {
        setIsLoading(true);
        try {
            const { data } = await axios.get(backendUrl + 'api/auth/is-auth')
    
            if (data.success) {
                setIsLoggedin(true);
                setUserData(data.userData);
            } else {
                setUserData(null);
                setIsLoggedin(false);
            }
    
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
            setIsLoggedin(false)
            setUserData(null)
        } finally {
            setIsLoading(false)
        }
    };
    useEffect(() => {
        getAuthState();
    }, []);

    const getUserData = async () => {
        setIsLoading(true);
        try {
            const { data } = await axios.get(backendUrl + 'api/user/data');

            if (data.success) {
                setUserData(data.userData);
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.message);

        } finally{
            setIsLoading(false); // stop loading
        }
    };
    
    

    const value = {
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData, setUserData,
        getUserData,isLoading,
        setIsLoading

    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}