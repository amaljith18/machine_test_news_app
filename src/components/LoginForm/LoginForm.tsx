import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./LoginForm.scss";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const loginData = { email, password };
    localStorage.setItem("loginData", JSON.stringify(loginData));
    console.log(JSON.stringify(loginData, null, 2));

    toast.success("Login successful!", {
      position: "top-right",
      autoClose: 2000,
    });

    setTimeout(() => {
      navigate("/"); 
    }, 2000);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>
          <span className="highlight">User</span> Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default LoginForm;
