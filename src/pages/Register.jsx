import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import api from "../api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    adminCode: "",
    imageUrl: "",
  });

  // const nav = useNavigate();
  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/register", form);
      console.log(res);
      alert(res.data.message);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form onSubmit={submit}>
        <h2>Register</h2>
        <input
          type="text"
          required
          value={form.name}
          name="name"
          placeholder="name"
          onChange={change}
        />
        <input
          type="text"
          required
          value={form.email}
          name="email"
          placeholder="email"
          onChange={change}
        />
        <input
          type="text"
          required
          value={form.password}
          name="password"
          placeholder="password"
          onChange={change}
        />
        <select value={form.role} required name="role" onChange={change}>
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
        {form.role === "admin" && (
          <input
            type="text"
            value={form.adminCode}
            name="adminCode"
            placeholder="adminCode"
            onChange={change}
          />
        )}
        <input
          type="text"
          required
          value={form.imageUrl}
          name="imageUrl"
          placeholder="imageUrl"
          onChange={change}
        />

        <button type="submit">register</button>
      </form>
    </div>
  );
};

export default Register;
