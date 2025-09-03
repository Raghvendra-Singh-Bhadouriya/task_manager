import { createContext, useState } from "react";

export const TaskFormShowContext = createContext();

export const TaskFormShowProvider = ({children}) => {
    const [ showForm, setShowForm ] = useState(false);

    const Open = () => setShowForm(true);
    const Close = () => setShowForm(false);

    return(
        <TaskFormShowContext.Provider value={{ showForm, Open, Close }}>
            {children}
        </TaskFormShowContext.Provider>
    )
}