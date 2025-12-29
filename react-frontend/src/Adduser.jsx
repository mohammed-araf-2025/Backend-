/*import { useState, useEffect } from "react";
import axios from "axios";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3000/api/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const submitUser = async () => {
    await axios.post("http://localhost:3000/api/users", {
      name,
      email
    });
    setName("");
    setEmail("");
    fetchUsers();
  };

  return (
    <div>
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={submitUser}>Add User</button>

      <h3>User List</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddUser;*/
import { useState, useEffect } from "react";
import axios from "axios";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3000/api/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const submitUser = async () => {
    if (!name || !email) return alert("Fill all fields");

    if (editId) {
      // UPDATE
      await axios.put(`http://localhost:3000/api/users/${editId}`, {
        name,
        email
      });
      setEditId(null);
    } else {
      // CREATE
      await axios.post("http://localhost:3000/api/users", {
        name,
        email
      });
    }

    setName("");
    setEmail("");
    fetchUsers();
  };

  const editUser = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{editId ? "Update User" : "Add User"}</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <br /><br />

      <button onClick={submitUser}>
        {editId ? "Update User" : "Add User"}
      </button>

      <h3>User List</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} - {u.email}
            <button onClick={() => editUser(u)} style={{ marginLeft: 10 }}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddUser;

