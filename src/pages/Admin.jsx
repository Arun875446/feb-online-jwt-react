import React from "react";
import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  const loadUsers = async () => {
    try {
      const res = await api.get("/");
      // console.log(res.data);
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    const res = await api.delete(`/${id}`);
    alert(res.data.message);
    loadUsers();
  };
  return (
    <div>
      All users
      {users.map((user) => (
        <div key={user._id} className="dashboard-container">
          <h2></h2>
          <img width="100px" src={user.imageUrl} alt={user.imageUrl} />
          <h3>
            {user.name}-{user.role}
          </h3>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => nav(`/edit/${user._id}`)}>edit</button>
            <button onClick={() => deleteUser(user._id)}>delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Admin;
