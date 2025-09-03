import { useState, createContext } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {

    const [ logIn, setLogIn ] = useState(false)

    // const LoggedIn = () => setLogIn(true);
    // const LoggedOut = () => setLogIn(false);

    return(
        <AuthContext.Provider value={{ logIn, setLogIn }}>
            {children}
        </AuthContext.Provider>
    )
}