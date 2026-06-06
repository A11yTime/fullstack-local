import { useEffect, useState } from "react";
import { api } from "./services/api";
import "./App.css";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ SINGLE SOURCE OF TRUTH FOR FETCHING USERS
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // ✅ LOAD ON MOUNT
 useEffect(() => {
  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  loadUsers();
}, []);

  // ✅ CREATE USER
  const addUser = async () => {
    if (!name || !email) return;

    try {
      await api.post("/users", { name, email });
      setName("");
      setEmail("");
      fetchUsers();
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  // ✅ DELETE USER (OPTIMIZED: no refetch needed)
  const deleteUser = async (id: number) => {
    try {
      await api.delete(`/users/${id}`);

      // instant UI update (better UX)
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">👥 User Management</h1>
        <p className="subtitle">
          Create, manage and organize your users
        </p>

        {/* FORM */}
        <div className="form-card">
          <input
            className="input"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="add-btn" onClick={addUser}>
            + Add User
          </button>
        </div>

        {/* USER LIST */}
        <div className="user-grid">
          {users.map((u) => (
            <div key={u.id} className="user-card">
              <div className="avatar">
                {u.name?.charAt(0).toUpperCase()}
              </div>

              <div className="user-info">
                <h3>{u.name}</h3>
                <p>{u.email}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteUser(u.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}