import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [contents, setContents] = useState([]);
  const [user, setUser] = useState({});

  useEffect(() => {
    fetchUser();
    fetchContent();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchContent = async () => {
    try {
      const res = await API.get("/content/");
      setContents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubscribe = async (creatorId) => {
    try {
      await API.post(`/subscriptions/subscribe/${creatorId}`);
      alert("Subscribed successfully");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Dashboard 🚀</h2>

      
      <h3>Welcome {user.sub} 👋</h3>
      <p>Role: {user.role}</p>
      <p>Total Content: {contents.length}</p>

      
      {contents.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{item.title}</h3>

          {item.is_premium ? (
            <div>
              <p>🔒 Premium Content</p>
              <button onClick={() => handleSubscribe(item.creator_id)}>
                Subscribe
              </button>
            </div>
          ) : (
            <p>{item.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;