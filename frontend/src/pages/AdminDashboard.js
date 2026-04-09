import { useEffect, useState } from "react";
import API from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [contents, setContents] = useState([]);
  const [subs, setSubs] = useState([]);
  const data = [
  { name: "Users", value: users.length },
  { name: "Content", value: contents.length },
];

  useEffect(() => {
    fetchUsers();
    fetchContent();
    fetchSubs(); 
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchContent = async () => {
    try {
      const res = await API.get("/admin/content");
      setContents(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  const fetchSubs = async () => {
  try {
    const res = await API.get("/admin/subscriptions");
    setSubs(res.data);
  } catch (err) {
    console.log(err);
  }
};

  return (

    
    <div>

        <h3>Analytics Chart 📊</h3>

<BarChart width={300} height={200} data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Bar dataKey="value" />
</BarChart>
      <h2>Admin Dashboard 👑</h2>

      
      <h3>Users</h3>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

  
      <h3>Content</h3>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Premium</th>
          </tr>
        </thead>

        <tbody>
          {contents.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.title}</td>
              <td>{c.is_premium ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Subscriptions</h3>

<table border="1">
  <thead>
    <tr>
      <th>ID</th>
      <th>User ID</th>
      <th>Creator ID</th>
      <th>Status</th>
    </tr>
  </thead>

  <tbody>
    {subs.map((s) => (
      <tr key={s.id}>
        <td>{s.id}</td>
        <td>{s.user_id}</td>
        <td>{s.creator_id}</td>
        <td>{s.status}</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );

  
}



export default AdminDashboard;