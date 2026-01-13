import { createContext, useEffect, useState } from "react"
import { IUserData, getAllLocalStorage, isUserLoggedIn, getUserData } from "../services/storage"

interface IAppContext {
    user: IUserData | null;
    isLoggedIn: boolean;
    setUserData: (user: IUserData | null) => void;
    setIsLoggedIn: (isLoggedIn: boolean) => void;
}
  
export const AppContext = createContext({} as IAppContext)
  
export const AppContextProvider = ({ children }: any) => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(isUserLoggedIn());
    const [user, setUser] = useState<IUserData | null>(getUserData());

    const setUserData = (userData: IUserData | null) => {
        setUser(userData);
    };

    // Initialize auth state from localStorage on mount
    useEffect(() => {
        const checkAuth = () => {
            const { isLoggedIn, user } = getAllLocalStorage();
            setIsLoggedIn(isLoggedIn);
            setUser(user);
        };

        checkAuth();
        
        // Optional: Listen for storage events to sync across tabs
        const handleStorageChange = () => {
            checkAuth();
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);
  
    return (
        <AppContext.Provider value={{ 
            user, 
            isLoggedIn, 
            setUserData,
            setIsLoggedIn 
        }}>
            {children}
        </AppContext.Provider>
    )
}
