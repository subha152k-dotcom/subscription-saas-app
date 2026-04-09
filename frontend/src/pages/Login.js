import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
const handleLogin = async () => {
  try {
    const data = new URLSearchParams();
    data.append("username", email);
    data.append("password", password);

    const res = await API.post(
      "/auth/login",
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    localStorage.setItem("token", res.data.access_token);

    window.location.href = "/dashboard";
  } catch (err) {
    console.log(err.response?.data);
    alert("Login failed");
  }
};
  return (
    <div>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;