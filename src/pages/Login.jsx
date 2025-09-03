import { Link, useNavigate } from "react-router-dom";
import React, { useReducer, useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const initialState = {
    email: "",
    password: ""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return {
                ...state,
                [action.name]: action.value
            }

        case "RESET":
            return initialState;

        default:
            return state;
    }
}

const Login = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState)
    const [ error, setError ] = useState("")
    const navigate = useNavigate()
    const { setLogIn } = useContext(AuthContext)

    function handleChange(e){
        setError("");
        dispatch({
            type: "SET_FIELD",
            name: e.target.name,
            value: e.target.value,
        })
    }

    async function handleSubmit(e){
        e.preventDefault();
        try {
            let res = await axios.post("https://task-manager-bc.onrender.com/login",state)

            dispatch({type: "RESET"})
            console.log("Login Successfully", res?.data)
            setError("")

            if(res.status === 200){
                localStorage.setItem("token", res.data.access_token);
                navigate("/");
                setLogIn(true);
            }

            alert("Login Successfully")

        } catch (error) {
            console.log("Error in Login", error.message)
            const msg= error.response?.data?.message || "Login failed"
            setError(msg)
        }
    }
    return(
        <>
        <div className="pt-[10%] h-[100vh]">
            <div className=" w-[40%] m-auto p-[2%] rounded-2xl shadow-2xl ">
                <h1 className="text-blue-500 font-bold text-4xl text-center">LogIn</h1>
            <form onSubmit={handleSubmit}>
                <label>Email: </label><br/>
                <input
                type="email"
                name="email"
                value={state.email}
                placeholder="Enter email"
                required
                onChange={handleChange}
                className="border border-gray-300  mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Password: </label><br/>
                <input
                type="password"
                name="password"
                value={state.password}
                placeholder="Enter password"
                required
                onChange={handleChange}
                className="border border-gray-300  mb-5 w-[100%] p-[1%] rounded-lg"
                />
                {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
                <br/>
                <button
                type="submit"
                className="block text-blue-500 w-[50%] mx-auto border font-bold px-4 py-1 rounded-full "
                >
                    Login
                </button>
            </form>
                
                <p className="text-center mt-[2%]">If you don't have an account. <Link to={"/signup"}><span className="text-green-500 font-bold">Create One</span></Link></p>
                
            </div>
        </div>
        </>
    )
}

export default Login;