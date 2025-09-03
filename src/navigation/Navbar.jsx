import { Link } from "react-router-dom";
import { useContext } from "react";
import { TaskFormShowContext } from "../context/ToggleFormContext";
import { AuthContext } from "../context/AuthContext";
import LogoutButton from "../pages/Logout";

const Navbar = () => {

    const { Open } = useContext(TaskFormShowContext);
    const { logIn } = useContext(AuthContext);

    return(
        <>
        <nav className="p-[2%] shadow-2xl top-[0%] w-[100%] fixed z-50 bg-gray-300/50 backdrop-blur-sm">
            <div className="flex justify-between">
                <div>
                    <Link to={"/"}>
                    <h1 className="text-2xl font-bold"><span className="text-red-500">Task</span>Manager</h1>
                    </Link>
                </div>
                <div className="flex w-[60%] justify-around">
                    <Link to={"/"}>
                        <p className="text-yellow-500 font-bold">Dashboard</p>
                    </Link>
                    {logIn ? 
                    (
                        <LogoutButton />
                    ) : (
                        <Link to={"/login"}>
                            <p className="text-blue-500 font-bold cursor-pointer">Login</p>
                        </Link>
                    )}
                    
                    {logIn && (
                        <button className="bg-red-500 text-white font-bold p-[1%] rounded-xl" onClick={Open}>Create Task</button>
                    )}
                    
                </div>
            </div>
        </nav>
        </>
    )
}

export default Navbar;