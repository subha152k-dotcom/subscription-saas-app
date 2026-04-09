import { useEffect, useState } from "react";
import API from "../services/api";

function AdminContent() {
  const [contents, setContents] = useState([]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await API.get("/admin/content");
      setContents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Admin - Content 📄</h2>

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
    </div>
  );
}

export default AdminContent;