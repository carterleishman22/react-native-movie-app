import React, {createContext, ReactNode, useContext, useEffect, useState} from 'react';
import { getCurrentUser } from '@/services/auth';
import {Models} from "appwrite";

type AuthContextType = {
    user: Models.User<Models.Preferences> | null;
    setUser: React.Dispatch<React.SetStateAction<Models.User<Models.Preferences> | null>>;
    checking: boolean;
};

type AuthProviderProps = {
    children: React.ReactNode;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: AuthProviderProps) => {

    //have to change this from UseState(null) to useState(AppwriteUser || null)
    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const check = async () => {
            const user = await getCurrentUser();
            setUser(user);
            setChecking(false);
        }
        check();
    }, []);

    return (
        <AuthContext.Provider value={{user, setUser, checking}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};