import React,{ useState, useReducer } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
    username: "",
    email: "",
    mob: "",
    password: "",
}

const reduder = (state, action) => {
    switch (action.type) {
        case "SET_DETAIL":
            return {
                ...state,
                [action.name]: action.value,
            }
        case "RESET":
            return initialState;
    
        default:
            return state;
    }
}

const SignUp = () => {

    const [ state, dispatch ] = useReducer(reduder, initialState);
    const [ error, setError ] = useState("");
    const navigate = useNavigate();

    function handleChange(e){
        setError("");
        dispatch({
            type: "SET_DETAIL",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault();
        try {
            let res = await axios.post("https://task-manager-bc.onrender.com/signup", state)

            dispatch({type: "RESET"})
            console.log(res?.data?.data)
            navigate("/login")
            setError("");
            alert("Signup successfully")
        } catch (error) {
            console.log("Error in SignUp:", error.message);
            const msg = error.response?.data?.message
            setError(msg);
        }
    }
    return(
        <>
        <div className="pt-[10%] h-[100vh]">
            <div className=" w-[40%] m-auto p-[2%] rounded-2xl shadow-2xl ">
                <h1 className="text-blue-500 font-bold text-4xl text-center">SignUp</h1>
            <form onSubmit={handleSubmit}>
                <label>UserName:</label><br/>
                <input
                type="text"
                name="username"
                value={state.username}
                placeholder="Username"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Email:</label><br/>
                <input
                type="email"
                name="email"
                value={state.email}
                placeholder="Email"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Number:</label><br/>
                <input
                type="number"
                name="mob"
                value={state.mob}
                placeholder="Mobile"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Password:</label><br/>
                <input
                type="password"
                name="password"
                value={state.password}
                placeholder="Password"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
                <br/>
                <button
                type="submit"
                className="block mx-auto w-[50%] text-green-500 mb-5 font-bold p-[1%] border rounded-full"
                >Create Account</button>
            </form>
            
                <p className="text-center mt-[2%]">You have already an account <Link to={"/login"}><span className="text-blue-500 font-bold">Login</span></Link></p>
            
            </div>
        </div>
        </>
    )
}

export default SignUp;