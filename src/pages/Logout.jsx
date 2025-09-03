import React,{ useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LogoutButton() {
  const navigate = useNavigate();
  const { setLogIn } = useContext(AuthContext);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");

    if (token) {
      await fetch("https://task-manager-bc.onrender.com/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Logged out Successfully")
    }

    // Remove token from localStorage
    localStorage.removeItem("token");

    // Redirect to login
    navigate("/login");
    setLogIn(false)
  };

  return (
    <p onClick={handleLogout} className="text-red-500 font-bold cursor-pointer">
      Logout
    </p>
  );
}

export default LogoutButton;
