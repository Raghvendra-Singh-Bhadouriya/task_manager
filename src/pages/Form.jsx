import React, { useState, useReducer, useContext } from "react";
import axios from "axios";
import { TaskFormShowContext } from "../context/ToggleFormContext"

const initialState = {
    title: "",
    description: "",
    status: "pending"
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return{
                ...state,
                [action.name] : action.value
            };
        case "RESET":
            return initialState
    
        default:
            return state
    }
}

const Form = () => {

    const [ state, dispatch ] = useReducer( reducer, initialState )
    const [ successMsg, setSuccessMsg ] = useState( false )

    const {showForm, Close} = useContext(TaskFormShowContext)

    function handleChange(e){
        dispatch({
            type: "SET_FIELD",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Authentication token not found. Please log in again.");
            return; // Stop the function if no token is found
        }

        try {
            let res = await axios.post("https://task-manager-bc.onrender.com/add_project", state,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )
            console.log("Project add succesfully:", res)

            //setSuccessMsg(true)
            alert("Task Added")
            dispatch({type: "RESET"})
            Close();
        } catch (error) {
            console.error("Error adding project: ", error.message);
            if (error.response) {
                console.error("Server responded with:", error.response.status, error.response.data);
                alert(`Error: ${error.response.data.message}`);
            } else {
                alert("Error adding project. Please try again.");
            }
        }
    }


    return(
        <>
        {showForm && (
        <div className=" w-[100%] h-[100vh] mt-[7%] p-[5%] absolute backdrop-blur-sm">
            <button onClick={Close}
                class="ml-[70%] block border border-red-500 text-white px-2 py-2 rounded-lg"
                >
                    ❌
            </button>
            <form onSubmit={handleSubmit} className=" w-[30%] m-[auto] p-[2%] rounded-2xl shadow-2xl bg-white">
                <label>Title: </label><br/>
                <input
                type="text"
                name="title"
                value={state.title}
                placeholder="title"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Description: </label><br/>
                <textarea
                typeof="text"
                name="description"
                value={state.description}
                placeholder="enter text"
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                />
                <br/>
                <label>Status: </label><br/>
                <select
                name="status"
                value={state.status}
                required
                onChange={handleChange}
                className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In-Progress</option>
                    <option value="completed">Completed</option>
                </select>
                <br/>
                <div className=" flex justify-center">
                    <button type="submit" className="bg-blue-500 text-white font-bold p-2 pl-4 pr-4 rounded-2xl">Add Project</button>
                </div>
                
            </form>
        </div>
        )}
        </>
    )
}

export default Form;