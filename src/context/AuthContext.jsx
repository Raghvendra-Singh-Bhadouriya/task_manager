import { useState, createContext, useEffect } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {

    const [ logIn, setLogIn ] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setLogIn(true);
        } else {
            setLogIn(false);
        }
    }, []); 

    return(
        <AuthContext.Provider value={{ logIn, setLogIn }}>
            {children}
        </AuthContext.Provider>
    )
}