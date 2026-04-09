import { useEffect, useState } from "react";
import API from "../services/api";

function AdminSubs() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    fetchSubs();
  }, []);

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
      <h2>Admin - Subscriptions 💳</h2>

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

export default AdminSubs;