import React,{ useReducer, useEffect, useState, useContext } from "react";
import axios from "axios";
import Form from "./Form";
import { AuthContext } from "../context/AuthContext";
import Loading from "./Loading";

const initialState = {
    loading: false,
    data: [],
    expectedLength: 0,
    error: false
}

function reducer(state, action){
    switch (action.type) {
        case "FETCH_START":
            return{
                ...state,
                loading: true
            }
        case "FETCH_SUCCESS":
            return{
                ...state,
                loading: false,
                data: action.payload,
            }
        case "FETCH_DELETE":
            return{
                ...state,
                data: action.payload
            }
        default:
            state;
    }
}

const Dashboard = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const [ updateFormData, setUpdateFormData ] = useState({
        title: "",
        description: "",
        status: ""
    });
    const [ showForm, setShowForm ] = useState(false);
    const [ editingId, setEditingId ] = useState(null);
    const [ loading, setLoading ] = useState(false);
    const { logIn } = useContext(AuthContext);


// ================================= fetchData function fetch data form backend by api ================================//
    async function fetchedData() {
        setLoading(true);
        try {
            dispatch({ type:"FETCH_START", loading: true });
            let res = await axios.get("https://task-manager-bc.onrender.com/all-projects");

            dispatch({ type:"FETCH_SUCCESS", loading: false, payload: res?.data?.data});
            //console.log(res?.data?.data?.length);
            setLoading(false);
        } catch (error) {
            dispatch({ type:"ERROR", error: true, loading: false });
            console.log("Error in fetching: ", error.message);
        } finally {
            setLoading(false)
        }
    }

// ===================================================================================================//
    function updateFormChange(e){
        setUpdateFormData({
            ...updateFormData,
            [e.target.name]: e.target.value
        });
    }
// ------------------- handleUpdate function for update data and store in backend --------------- //
    async function handleUpdate(e){
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Authentication token not found. Please log in again.");
            return; // Stop the function if no token is found
        }

        try {
            let res = await axios.put(`https://task-manager-bc.onrender.com/update_project/${editingId}`,updateFormData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            

            const updatedList = state.data.map(task => task._id === editingId ? res.data.data : task);
            dispatch({ type: "FETCH_SUCCESS", payload: updatedList });

            console.log("Project updated successfully", res);
            alert("Project updated successfully", res)
            setShowForm(false);
            setEditingId(null);
        } catch (error) {
            console.log("Error in updating project", error.message);
            alert(`Error updating task: ${error.response?.data?.message || "Something went wrong."}`);
        }
    }

    function handleCancleAndCloseEditForm(){
        setShowForm(false)
    }

// ========================================= handleDelete Function for delete the task =================================================//
    async function handleDelete(id){

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Authentication token not found. Please log in again.");
            return; // Stop the function if no token is found
        }
        
        try {
            await axios.delete(`https://task-manager-bc.onrender.com/delete_project/${id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )
            dispatch({ type: "FETCH_DELETE", payload: state.data.filter(task => task._id !== id) })
            console.log("successfully deleted")
            
        } catch (error) {
            console.log("error in delete data:", error .message)
            alert(`Error deleting task: ${error.response?.data?.message || "Something went wrong."}`);
        }
    }

    useEffect(() => {
        fetchedData()
    }, [])

    return(
        <>
        <Form />
        <div className="pt-[0%] h-[100vh]">
            {/* ================================= Update Data Form =============================== */}
            {showForm && (
                <div className="w-[100%] flex items-center justify-center h-screen backdrop-blur-sm absolute">
                <form onSubmit={handleUpdate} className=" w-[30%] p-[2%] rounded-2xl shadow-2xl bg-white ">
                    <label>Update Title:</label><br/>
                    <input
                    type="text"
                    name="title"
                    value={updateFormData.title}
                    onChange={updateFormChange}
                    className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                    />
                    <br/>

                    <label>Update Description</label><br/>
                    <textarea
                    name="description"
                    value={updateFormData.description}
                    onChange={updateFormChange}
                    className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                    />
                    <br/>

                    <label>Update Status</label><br/>
                    <select
                    name="status"
                    value={updateFormData.status}
                    onChange={updateFormChange}
                    className="border border-gray-300 mb-5 w-[100%] p-[1%] rounded-lg"
                    >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In-Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                    <br/>

                    <div className="w-[80%] m-auto flex justify-between">
                        <button onClick={handleCancleAndCloseEditForm}
                        className="border border-red-500 text-red-500 font-bold px-[6%] py-[2%] rounded-2xl"
                        >
                            Cancle
                        </button>
                        <button type="submit"
                        className="border border-blue-500 text-blue-500 font-bold px-[6%] py-[2%] rounded-2xl"
                        >
                            Update
                        </button>
                    </div>
                </form>
                </div>
            )}

            {/* =============================== Task Data Show on UI ============================== */}
            {loading ? ( 
                <Loading count = {state?.data?.length || 20}/> 
            ) : (
            <div className=" w-[80%] m-auto pt-[10%] grid grid-cols-4 gap-4">
                {state?.data?.map((task) => {
                    return(
                        <div key={task._id}
                            className="rounded-2xl shadow-2xl p-[5%]"
                        >
                            <h2><strong>Title:</strong> {task.title}</h2>
                            <p><strong>Desc:</strong> {task.description}</p>
                            <p><strong>Status:</strong> {task.status}</p>
                            <p><strong>Created on:</strong> {task.createdAt}</p>

                            {logIn && (
                            <div className=" m-auto mt-[4%] w-[80%] flex justify-between">
                                <button 
                                onClick={() => {
                                    setShowForm(true);
                                    setEditingId(task._id)
                                    setUpdateFormData({
                                        title: task.title,
                                        description: task.description,
                                        status: task.status
                                    })
                                }}
                                className="bg-blue-500 px-[6%] py-[2%] text-white font-bold rounded-xl"
                                >
                                    Edit
                                </button>
                                <button 
                                onClick={() => handleDelete(task._id)}
                                className="bg-red-500 px-[6%] py-[2%] text-white font-bold rounded-xl"
                                >
                                    Delete
                                </button>
                            </div>
                            )}
                        </div>
                    )
                })}
            </div>
            )}
        </div>
        
        </>
    )
}

export default Dashboard;